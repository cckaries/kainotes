<?php
/**
 * Plugin Name: KaiNotes Core
 * Description: Custom post type (kn_note), server-side paywall, kainotes/v1 REST API, and frontend SSR SEO integration.
 * Version: 0.1.0
 * Author: KaiNotes
 */

if (!defined('ABSPATH')) {
    exit;
}

define('KN_CORE_DIR', plugin_dir_path(__FILE__));
define('KN_NS', 'kainotes/v1');

/**
 * Register kn_note custom post type and /notes/{id} rewrite rule.
 */
add_action('init', function () {
    register_post_type('kn_note', [
        'labels' => [
            'name' => 'KaiNotes 筆記',
            'singular_name' => 'KaiNotes 筆記',
        ],
        'public' => true,
        'show_in_rest' => false,
        'has_archive' => false,
        'rewrite' => ['slug' => 'article', 'with_front' => false],
        'supports' => ['title', 'custom-fields'],
        'menu_icon' => 'dashicons-media-document',
    ]);
});

register_activation_hook(__FILE__, function () {
    do_action('init');
    kn_install_schema();
    flush_rewrite_rules();
});

/**
 * Create custom database tables for future features (bookmarks, follows, likes, quote reports).
 * UI is not exposed in v1; tables are pre-created cleanly for future releases.
 */
function kn_install_schema(): void {
    global $wpdb;
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    $charset = $wpdb->get_charset_collate();
    $p = $wpdb->prefix;

    dbDelta("CREATE TABLE {$p}kn_bookmarks (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        user_id BIGINT UNSIGNED NOT NULL,
        note_post_id BIGINT UNSIGNED NOT NULL,
        note_type VARCHAR(32) NOT NULL DEFAULT '',
        series VARCHAR(120) NOT NULL DEFAULT '',
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY user_note (user_id, note_post_id),
        KEY user_type (user_id, note_type),
        KEY user_series (user_id, series)
    ) {$charset};");

    dbDelta("CREATE TABLE {$p}kn_follows (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        user_id BIGINT UNSIGNED NOT NULL,
        target_type VARCHAR(20) NOT NULL,
        target_key VARCHAR(120) NOT NULL,
        notify_channel VARCHAR(20) NOT NULL DEFAULT 'all',
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY user_target (user_id, target_type, target_key),
        KEY target_lookup (target_type, target_key)
    ) {$charset};");

    dbDelta("CREATE TABLE {$p}kn_likes (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        user_id BIGINT UNSIGNED NOT NULL,
        note_post_id BIGINT UNSIGNED NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY user_note (user_id, note_post_id)
    ) {$charset};");

    dbDelta("CREATE TABLE {$p}kn_reports (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        user_id BIGINT UNSIGNED NOT NULL DEFAULT 0,
        note_post_id BIGINT UNSIGNED NOT NULL,
        section_id VARCHAR(64) NOT NULL DEFAULT '',
        quote_text TEXT NOT NULL,
        suggested_text TEXT NOT NULL,
        quote_prefix VARCHAR(120) NOT NULL DEFAULT '',
        quote_suffix VARCHAR(120) NOT NULL DEFAULT '',
        start_offset INT UNSIGNED NOT NULL DEFAULT 0,
        end_offset INT UNSIGNED NOT NULL DEFAULT 0,
        comment_text TEXT NOT NULL,
        status VARCHAR(20) NOT NULL DEFAULT 'open',
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        resolved_at DATETIME NULL DEFAULT NULL,
        PRIMARY KEY (id),
        KEY note_status (note_post_id, status)
    ) {$charset};");

    dbDelta("CREATE TABLE {$p}kn_revisions (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        note_post_id BIGINT UNSIGNED NOT NULL,
        editor_id BIGINT UNSIGNED NOT NULL DEFAULT 0,
        source VARCHAR(32) NOT NULL DEFAULT 'direct',
        note VARCHAR(255) NOT NULL DEFAULT '',
        markdown LONGTEXT NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        KEY note_created (note_post_id, created_at)
    ) {$charset};");
}

/**
 * Resolve effective permissions (copy, share, bookmark, comment) by priority:
 * note post meta > series policy > type policy > default true.
 */
function kn_get_note_permissions(WP_Post $post): array {
    $type = get_post_meta($post->ID, '_kn_type', true) ?: 'podcast-notes';
    $series = get_post_meta($post->ID, '_kn_series', true) ?: '';
    $type_pol = get_option('kn_policy_type', []);
    $series_pol = get_option('kn_policy_series', []);
    $keys = ['copy', 'share', 'bookmark', 'comment'];
    $out = [];

    foreach ($keys as $k) {
        $pm = get_post_meta($post->ID, '_kn_allow_' . $k, true);
        if ($pm !== '') {
            $out[$k] = (bool) intval($pm);
        } elseif ($series !== '' && isset($series_pol[$series][$k])) {
            $out[$k] = (bool) $series_pol[$series][$k];
        } elseif (isset($type_pol[$type][$k])) {
            $out[$k] = (bool) $type_pol[$type][$k];
        } else {
            $out[$k] = true;
        }
    }
    return $out;
}

/**
 * Parse YAML frontmatter and body from a Markdown string.
 */
function kn_parse_markdown(string $raw): array {
    $raw = str_replace(["\r\n", "\r"], "\n", $raw);
    $meta = [];
    $body = $raw;

    if (preg_match('/^---\n(.*?)\n---\n?(.*)$/s', $raw, $m)) {
        $yaml = $m[1];
        $body = $m[2];
        foreach (explode("\n", $yaml) as $line) {
            if (!preg_match('/^([a-zA-Z0-9_]+)\s*:\s*(.*)$/', trim($line), $kv)) {
                continue;
            }
            $k = $kv[1];
            $v = trim($kv[2]);
            if ($k === 'tickers' && preg_match('/^\[(.*)\]$/', $v, $arr)) {
                $items = array_filter(array_map(function ($s) {
                    return trim($s, " \t\"'");
                }, explode(',', $arr[1])));
                $meta['tickers'] = array_values($items);
            } elseif ($k === 'access' && preg_match('/free_until\s*:\s*([a-zA-Z0-9_-]+)/', $v, $ac)) {
                $meta['free_until'] = $ac[1];
            } else {
                $meta[$k] = trim($v, "\"'");
            }
        }
    }

    if (empty($meta['excerpt']) && preg_match('/##\s*(?:摘要|Summary).*?\n+(.+?)(?:\n\n|\n##|$)/s', $body, $ex)) {
        $plain = preg_replace('/\[([^\]]+)\]\([^)]+\)/', '$1', $ex[1]);
        $plain = trim(preg_replace('/[*_`#]+/', '', $plain));
        $meta['excerpt'] = mb_substr($plain, 0, 180);
    }

    return ['meta' => $meta, 'body' => $body];
}

function kn_paywall_rules(): array {
    $r = get_option('kn_paywall_rules', []);
    return is_array($r) ? array_merge(['global' => 'key-data', 'topics' => [], 'series' => [], 'articles' => []], $r) : ['global' => 'key-data', 'topics' => [], 'series' => [], 'articles' => []];
}

function kn_resolve_free_until(int $post_id, string $slug, string $series, string $topic): string {
    $r = kn_paywall_rules();
    if ($slug !== '' && !empty($r['articles'][$slug])) return (string) $r['articles'][$slug];
    if ($series !== '' && !empty($r['series'][$series])) return (string) $r['series'][$series];
    if ($topic !== '' && !empty($r['topics'][$topic])) return (string) $r['topics'][$topic];
    $meta = (string) get_post_meta($post_id, '_kn_free_until', true);
    return $meta ?: (string) ($r['global'] ?: 'key-data');
}

function kn_effective_cut(string $raw, string $free_until): string {
    if ($free_until === 'none' || $free_until === '') return 'none';
    if ($free_until === 'locked') return 'locked';
    if ($free_until === 'key-data') {
        if (preg_match('/^##\s+.*\{#key-data\}/m', $raw)) return 'key-data';
        if (preg_match('/^##\s+.*\{#summary\}/m', $raw)) return 'summary';
        return 'locked';
    }
    if ($free_until === 'summary') {
        if (preg_match('/^##\s+.*\{#summary\}/m', $raw)) return 'summary';
        return 'locked';
    }
    return $free_until;
}

/**
 * Server-side paywall trimmer: removes paid sections based on access.free_until.
 */
function kn_trim_markdown(string $raw, string $free_until): string {
    $eff = kn_effective_cut($raw, $free_until);
    if ($eff === 'none') {
        return $raw;
    }

    $head = '';
    if (preg_match('/^(---\n.*?\n---\n)/s', str_replace(["\r\n", "\r"], "\n", $raw), $hm)) {
        $head = $hm[1];
    }
    if ($eff === 'locked') {
        return $head;
    }

    $parsed = kn_parse_markdown($raw);
    $body = $parsed['body'];
    $parts = preg_split('/(?=^##\s+)/m', $body, -1, PREG_SPLIT_NO_EMPTY);
    $kept = [];

    foreach ($parts as $sec) {
        $kept[] = $sec;
        if ($eff === 'summary' && preg_match('/^##\s+.*\{#summary\}/m', $sec)) {
            break;
        }
        if ($eff === 'key-data' && preg_match('/^##\s+.*\{#key-data\}/m', $sec)) {
            break;
        }
    }

    return $head . implode('', $kept);
}

function kn_locked_summary(string $raw, string $free_until): array {
    $eff = kn_effective_cut($raw, $free_until);
    if ($eff === 'none') return [];
    $parsed = kn_parse_markdown($raw);
    $parts = preg_split('/(?=^##\s+)/m', $parsed['body'], -1, PREG_SPLIT_NO_EMPTY);
    $locked = [];
    $past = ($eff === 'locked');
    foreach ($parts as $sec) {
        if (!$past) {
            if (($eff === 'summary' && preg_match('/^##\s+.*\{#summary\}/m', $sec))
                || ($eff === 'key-data' && preg_match('/^##\s+.*\{#key-data\}/m', $sec))) {
                $past = true;
            }
            continue;
        }
        if (!preg_match('/^##\s+([^\n]+)/', $sec, $hm)) continue;
        $raw_t = trim($hm[1]);
        $sid = '';
        if (preg_match('/\{#([^}]+)\}\s*$/', $raw_t, $idm)) {
            $sid = $idm[1];
            $raw_t = trim(preg_replace('/\s*\{#[^}]+\}\s*$/', '', $raw_t));
        }
        $kind = in_array($sid, ['strategy','review','sources','summary','key-data','life','joke','books','food'], true) ? $sid : 'topic';
        $bull = preg_match_all('/^###\s*利多\b/m', $sec);
        $bear = preg_match_all('/^###\s*利空\b/m', $sec);
        $neutral = preg_match_all('/^###\s*中立\b/m', $sec);
        $split = preg_match_all('/^###\s*分歧\b/m', $sec);
        $items = ($kind === 'strategy' || $kind === 'review') ? preg_match_all('/^(?:-|\d+\.)\s+/m', $sec) : 0;
        $preview = '';
        if (empty($locked)) {
            $lines = array_values(array_filter(array_map('trim', explode("\n", preg_replace('/^##[^\n]*\n?/', '', $sec)))));
            foreach ($lines as $ln) {
                if (str_starts_with($ln, '#')) continue;
                $preview = preg_replace('/^[-*]\s+|\*\*|`/', '', $ln);
                $preview = mb_substr($preview, 0, 110);
                break;
            }
        }
        $locked[] = [
            'title' => $raw_t,
            'kind' => $kind,
            'bull' => $bull,
            'bear' => $bear,
            'neutral' => $neutral,
            'split' => $split,
            'items' => $items,
            'preview' => $preview,
        ];
    }
    return $locked;
}

/**
 * Resolve a user's avatar URL and mode across all endpoints.
 */
function kn_resolve_avatar(int $uid, int $size = 96): array {
    $custom = get_user_meta($uid, 'kn_avatar', true) ?: '';
    $google = get_user_meta($uid, 'kn_google_avatar', true) ?: '';
    $mode = get_user_meta($uid, 'kn_avatar_mode', true);
    if (!$mode) $mode = $custom ? 'custom' : ($google ? 'google' : 'gravatar');
    $grav = get_avatar_url($uid, ['size' => $size]);
    $effective = $mode === 'custom' ? ($custom ?: $grav) : ($mode === 'google' ? ($google ?: $grav) : $grav);
    return [
        'avatar' => $effective,
        'custom_avatar' => $custom,
        'google_avatar' => $google ?: $grav,
        'gravatar_avatar' => $grav,
        'avatar_mode' => $mode,
    ];
}

/**
 * Determine current user's membership status.
 */
function kn_get_member_info(): array {
    if (!is_user_logged_in()) {
        return ['member' => 'guest'];
    }

    $user = wp_get_current_user();
    $av = kn_resolve_avatar($user->ID, 120);
    $eff_av = $av['avatar'];

    if (user_can($user, 'manage_options')) {
        return [
            'member' => 'admin',
            'name' => $user->display_name,
            'avatar' => $eff_av,
            'plan' => '管理員',
        ];
    }

    $is_active = false;
    $next_charge = null;

    if (function_exists('wcs_user_has_subscription') && wcs_user_has_subscription($user->ID, '', 'active')) {
        $is_active = true;
    } else {
        $until = get_user_meta($user->ID, '_kn_member_until', true);
        if ($until && strtotime($until) > time()) {
            $is_active = true;
            $next_charge = gmdate('c', strtotime($until));
        }
    }

    $custom_av = get_user_meta($user->ID, 'kn_avatar', true) ?: '';
    $google_av = get_user_meta($user->ID, 'kn_google_avatar', true) ?: '';
    $av_mode = get_user_meta($user->ID, 'kn_avatar_mode', true);
    if (!$av_mode) $av_mode = $custom_av ? 'custom' : ($google_av ? 'google' : 'gravatar');
    $grav_av = get_avatar_url($user->ID, ['size' => 120]);
    $eff_av = $av_mode === 'custom' ? ($custom_av ?: $grav_av) : ($av_mode === 'google' ? ($google_av ?: $grav_av) : $grav_av);

    return [
        'member' => 'member',
        'name' => $user->display_name,
        'avatar' => $eff_av,
        'plan' => $is_active ? '月訂閱' : '免費會員',
        'next_charge' => $next_charge,
    ];
}

/**
 * Build NoteMeta array from a kn_note post.
 */
function kn_note_meta(WP_Post $post): array {
    $tickers = get_post_meta($post->ID, '_kn_tickers', true);
    $series = (string) (get_post_meta($post->ID, '_kn_series', true) ?: '');
    $topic = (string) (get_post_meta($post->ID, '_kn_topic', true) ?: '');
    return [
        'id' => $post->post_name,
        'type' => get_post_meta($post->ID, '_kn_type', true) ?: 'podcast-notes',
        'topic' => $topic,
        'title' => $post->post_title,
        'series' => $series,
        'host' => get_post_meta($post->ID, '_kn_host', true) ?: '',
        'published_at' => get_post_meta($post->ID, '_kn_published_at', true) ?: get_the_date('c', $post),
        'created_at' => get_post_time('c', true, $post),
        'coverage' => get_post_meta($post->ID, '_kn_coverage', true) ?: '',
        'source_url' => get_post_meta($post->ID, '_kn_source_url', true) ?: '',
        'show_cover' => get_post_meta($post->ID, '_kn_show_cover', true) ?: '',
        'tickers' => is_array($tickers) ? $tickers : [],
        'free_until' => kn_resolve_free_until($post->ID, $post->post_name, $series, $topic),
        'excerpt' => get_post_meta($post->ID, '_kn_excerpt', true) ?: '',
    ];
}

/**
 * Register kainotes/v1 REST API routes.
 */
add_action('rest_api_init', function () {
    register_rest_route(KN_NS, '/notes', [
        [
            'methods' => 'GET',
            'permission_callback' => '__return_true',
            'callback' => function () {
                $posts = get_posts([
                    'post_type' => 'kn_note',
                    'post_status' => 'publish',
                    'posts_per_page' => -1,
                    'orderby' => 'date',
                    'order' => 'DESC',
                ]);
                return rest_ensure_response(array_map('kn_note_meta', $posts));
            },
        ],
        [
            'methods' => 'POST',
            'permission_callback' => function () {
                return current_user_can('edit_posts');
            },
            'callback' => function (WP_REST_Request $req) {
                $raw = (string) $req->get_param('markdown');
                if (trim($raw) === '') {
                    return new WP_Error('empty_markdown', 'markdown is required', ['status' => 400]);
                }

                $parsed = kn_parse_markdown($raw);
                $m = $parsed['meta'];
                $slug = sanitize_title($m['id'] ?? ('note-' . time()));

                $existing = get_page_by_path($slug, OBJECT, 'kn_note');
                $post_data = [
                    'post_type' => 'kn_note',
                    'post_status' => 'publish',
                    'post_name' => $slug,
                    'post_title' => sanitize_text_field($m['title'] ?? $slug),
                ];

                if ($existing) {
                    $post_data['ID'] = $existing->ID;
                    $post_id = wp_update_post($post_data, true);
                } else {
                    $post_data['post_date'] = current_time('mysql');
                    $post_data['post_date_gmt'] = current_time('mysql', 1);
                    $post_id = wp_insert_post($post_data, true);
                }

                if (is_wp_error($post_id)) {
                    return $post_id;
                }

                $src_url = (string) ($req->get_param('audio_url') ?: ($m['source_url'] ?? $m['audio_url'] ?? ''));
                update_post_meta($post_id, '_kn_markdown', $raw);
                update_post_meta($post_id, '_kn_type', $m['type'] ?? 'podcast-notes');
                update_post_meta($post_id, '_kn_topic', $m['topic'] ?? '');
                update_post_meta($post_id, '_kn_series', $m['series'] ?? '');
                update_post_meta($post_id, '_kn_host', $m['host'] ?? '');
                update_post_meta($post_id, '_kn_published_at', $m['published_at'] ?? get_the_date('c', $post_id));
                update_post_meta($post_id, '_kn_coverage', $m['coverage'] ?? '');
                if ($src_url !== '') update_post_meta($post_id, '_kn_source_url', esc_url_raw($src_url));
                update_post_meta($post_id, '_kn_show_cover', esc_url_raw($m['show_cover'] ?? ''));
                update_post_meta($post_id, '_kn_tickers', $m['tickers'] ?? []);
                update_post_meta($post_id, '_kn_free_until', $m['free_until'] ?? 'key-data');
                update_post_meta($post_id, '_kn_excerpt', $m['excerpt'] ?? '');

                return rest_ensure_response(['id' => $slug, 'post_id' => $post_id, 'url' => untrailingslashit(home_url()) . '/article/' . $slug]);
            },
        ],
    ]);

    register_rest_route(KN_NS, '/notes/(?P<id>[a-zA-Z0-9_-]+)', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $req) {
            $slug = sanitize_title($req->get_param('id'));
            $post = get_page_by_path($slug, OBJECT, 'kn_note');
            if (!$post || $post->post_status !== 'publish') {
                return new WP_Error('not_found', 'Note not found', ['status' => 404]);
            }

            $raw = (string) get_post_meta($post->ID, '_kn_markdown', true);
            $series = (string) (get_post_meta($post->ID, '_kn_series', true) ?: '');
            $topic = (string) (get_post_meta($post->ID, '_kn_topic', true) ?: '');
            $free_until = kn_resolve_free_until($post->ID, $slug, $series, $topic);
            $me = kn_get_member_info();

            $gated = false;
            $locked_info = [];
            $guest_quota = null;
            $client_ip = trim(explode(',', (string) ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'))[0]);
            if ($me['member'] === 'guest') {
                $did = preg_replace('/[^a-zA-Z0-9_-]/', '', (string) $req->get_param('did'));
                $ip_key = 'kn_ip_v_' . md5($client_ip);
                $ip_views = get_transient($ip_key);
                if (!is_array($ip_views)) $ip_views = [];
                $dev_key = $did !== '' ? ('kn_dev_v_' . md5($did)) : '';
                $dev_views = $dev_key !== '' ? get_transient($dev_key) : [];
                if (!is_array($dev_views)) $dev_views = [];

                $in_ip = in_array($slug, $ip_views, true);
                $in_dev = $dev_key === '' || in_array($slug, $dev_views, true);
                if (!$in_ip || !$in_dev) {
                    if (count($ip_views) < 3 && ($dev_key === '' || count($dev_views) < 3)) {
                        if (!$in_ip) {
                            $ip_views[] = $slug;
                            set_transient($ip_key, $ip_views, 0);
                        }
                        if ($dev_key !== '' && !$in_dev) {
                            $dev_views[] = $slug;
                            set_transient($dev_key, $dev_views, 0);
                        }
                    } else {
                        $locked_info = kn_locked_summary($raw, $free_until);
                        $raw = kn_trim_markdown($raw, $free_until);
                        $gated = true;
                    }
                }
                $used = max(count($ip_views), $dev_key !== '' ? count($dev_views) : 0);
                $guest_quota = [
                    'used' => $used,
                    'limit' => 3,
                    'remaining' => max(0, 3 - $used),
                ];
            }

            return rest_ensure_response([
                'id' => $slug,
                'markdown' => $raw,
                'gated' => $gated,
                'locked_info' => $locked_info,
                'guest_quota' => $guest_quota,
                'copy_enabled' => (bool) get_option('kn_copy_enabled', false),
            ]);
        },
    ]);

    register_rest_route(KN_NS, '/admin/paywall', [
        [
            'methods' => 'GET',
            'permission_callback' => function () {
                return current_user_can('manage_options');
            },
            'callback' => function () {
                return rest_ensure_response(kn_paywall_rules());
            },
        ],
        [
            'methods' => 'POST',
            'permission_callback' => function () {
                return current_user_can('manage_options');
            },
            'callback' => function (WP_REST_Request $req) {
                $scope = sanitize_text_field((string) $req->get_param('scope'));
                $key = (string) $req->get_param('key');
                $val = sanitize_text_field((string) $req->get_param('value'));
                $rules = kn_paywall_rules();
                $allowed = ['none', 'summary', 'key-data', 'locked', ''];
                if (!in_array($val, $allowed, true)) {
                    return new WP_Error('invalid_value', 'Invalid cut value', ['status' => 400]);
                }
                if ($scope === 'global') {
                    $rules['global'] = $val ?: 'key-data';
                } elseif (in_array($scope, ['topics', 'series', 'articles'], true) && $key !== '') {
                    if ($val === '') unset($rules[$scope][$key]);
                    else $rules[$scope][$key] = $val;
                } else {
                    return new WP_Error('invalid_scope', 'Invalid scope or key', ['status' => 400]);
                }
                update_option('kn_paywall_rules', $rules);
                return rest_ensure_response($rules);
            },
        ],
    ]);

    register_rest_route(KN_NS, '/track', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $req) {
            $origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
            $host = wp_parse_url(home_url(), PHP_URL_HOST);
            if ($origin && wp_parse_url($origin, PHP_URL_HOST) !== $host) {
                return new WP_Error('csrf_origin', 'Invalid origin', ['status' => 403]);
            }
            $ip = trim(explode(',', (string) ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'))[0]);
            $rl_k = 'kn_rl_track_' . md5($ip);
            $cnt = (int) get_transient($rl_k);
            if ($cnt >= 60) return new WP_Error('rate_limited', '請求過於頻繁，請稍後再試', ['status' => 429]);
            set_transient($rl_k, $cnt + 1, 60);
            $b = $req->get_json_params();
            $ev = sanitize_key($b['event'] ?? 'view');
            if (!in_array($ev, ['view', 'share', 'bookmark', 'login'], true)) {
                return new WP_Error('bad_event', 'Invalid event', ['status' => 400]);
            }
            $nid = sanitize_title($b['note_id'] ?? '');
            $day = current_time('Y-m-d');
            $mon = current_time('Y-m');
            $ip_raw = trim(explode(',', (string) ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'))[0]);
            $ip_h = substr(md5($ip_raw), 0, 12);
            $stats = get_option('kn_stats', ['days' => [], 'months' => [], 'notes' => []]);
            $d = &$stats['days'][$day];
            if (!is_array($d)) $d = ['pv' => 0, 'uv' => [], 'share' => 0, 'bookmark' => 0, 'login' => 0];
            if ($ev === 'view') {
                $d['pv']++;
                if (!in_array($ip_h, $d['uv'], true) && count($d['uv']) < 5000) $d['uv'][] = $ip_h;
                $m_uv = &$stats['months'][$mon];
                if (!is_array($m_uv)) $m_uv = [];
                if (!in_array($ip_h, $m_uv, true) && count($m_uv) < 20000) $m_uv[] = $ip_h;
            } else {
                $d[$ev] = ($d[$ev] ?? 0) + 1;
            }
            if ($nid) {
                $n = &$stats['notes'][$nid];
                if (!is_array($n)) $n = ['pv' => 0, 'uv' => [], 'share' => 0, 'bookmark' => 0];
                if ($ev === 'view') {
                    $n['pv']++;
                    if (!in_array($ip_h, $n['uv'], true) && count($n['uv']) < 5000) $n['uv'][] = $ip_h;
                } elseif (isset($n[$ev])) {
                    $n[$ev]++;
                }
            }
            update_option('kn_stats', $stats, false);
            return rest_ensure_response(['ok' => true]);
        },
    ]);

    register_rest_route(KN_NS, '/analytics', [
        'methods' => 'GET',
        'permission_callback' => function () { return current_user_can('manage_options'); },
        'callback' => function () {
            $today = current_time('Y-m-d');
            $days_out = [];
            $notes_out = [];
            $dau = 0;
            $mau = 0;
            if (defined('KN_UMAMI_WEBSITE_ID') && KN_UMAMI_WEBSITE_ID && defined('KN_UMAMI_TOKEN') && KN_UMAMI_TOKEN) {
                $umami_get = function (string $path) {
                    $res = wp_remote_get('https://analytics.kainotes.app' . $path, [
                        'timeout' => 8,
                        'headers' => ['Authorization' => 'Bearer ' . KN_UMAMI_TOKEN, 'Accept' => 'application/json'],
                    ]);
                    if (is_wp_error($res) || wp_remote_retrieve_response_code($res) >= 400) return null;
                    return json_decode(wp_remote_retrieve_body($res), true);
                };
                $now_ms = time() * 1000;
                $d14_ms = (time() - 13 * 86400) * 1000;
                $d30_ms = (time() - 29 * 86400) * 1000;
                $wid = rawurlencode(KN_UMAMI_WEBSITE_ID);
                $pv_res = $umami_get("/api/websites/{$wid}/pageviews?startAt={$d14_ms}&endAt={$now_ms}&unit=day&timezone=Asia/Taipei");
                if (is_array($pv_res)) {
                    foreach (($pv_res['pageviews'] ?? []) as $pt) {
                        $d = substr((string) ($pt['x'] ?? ''), 0, 10);
                        if ($d) $days_out[$d]['pv'] = (int) ($pt['y'] ?? 0);
                    }
                    foreach (($pv_res['sessions'] ?? []) as $pt) {
                        $d = substr((string) ($pt['x'] ?? ''), 0, 10);
                        if ($d) $days_out[$d]['uv'] = (int) ($pt['y'] ?? 0);
                    }
                    if (isset($days_out[$today]['uv'])) $dau = (int) $days_out[$today]['uv'];
                }
                $st30 = $umami_get("/api/websites/{$wid}/stats?startAt={$d30_ms}&endAt={$now_ms}");
                if (is_array($st30) && isset($st30['visitors']['value'])) $mau = (int) $st30['visitors']['value'];
                $urls = $umami_get("/api/websites/{$wid}/metrics?startAt={$d14_ms}&endAt={$now_ms}&type=path&limit=200");
                if (empty($urls)) $urls = $umami_get("/api/websites/{$wid}/metrics?startAt={$d14_ms}&endAt={$now_ms}&type=url&limit=200");
                if (is_array($urls)) {
                    foreach ($urls as $u) {
                        if (preg_match('#^/notes?/([^/?]+)#', (string) ($u['x'] ?? ''), $mm)) {
                            $nid = $mm[1];
                            $pv = (int) ($u['y'] ?? 0);
                            $prev = $notes_out[$nid] ?? ['pv' => 0, 'uv' => 0, 'share' => 0, 'bookmark' => 0];
                            $notes_out[$nid] = [
                                'pv' => $prev['pv'] + $pv,
                                'uv' => $prev['uv'] + $pv,
                                'share' => $prev['share'],
                                'bookmark' => $prev['bookmark'],
                            ];
                        }
                    }
                }
            }
            return rest_ensure_response([
                'dau' => $dau,
                'mau' => $mau,
                'days' => $days_out,
                'notes' => $notes_out,
            ]);
        },
    ]);

    register_rest_route(KN_NS, '/login', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $req) {
            $origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
            $host = wp_parse_url(home_url(), PHP_URL_HOST);
            if ($origin && wp_parse_url($origin, PHP_URL_HOST) !== $host) {
                return new WP_Error('csrf_origin', 'Invalid origin', ['status' => 403]);
            }
            $ip = trim(explode(',', (string) ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'))[0]);
            $rl_k = 'kn_rl_auth_' . md5($ip);
            $cnt = (int) get_transient($rl_k);
            if ($cnt >= 15) return new WP_Error('rate_limited', '請求過於頻繁，請稍後再試', ['status' => 429]);
            set_transient($rl_k, $cnt + 1, 60);
            $b = $req->get_json_params();
            $u = sanitize_text_field($b['username'] ?? '');
            $p = (string) ($b['password'] ?? '');
            if (!$u || !$p) return new WP_Error('missing', '請輸入帳號與密碼', ['status' => 400]);
            $user = wp_signon(['user_login' => $u, 'user_password' => $p, 'remember' => true], is_ssl());
            if (is_wp_error($user)) return new WP_Error('auth_fail', '帳號或密碼錯誤', ['status' => 401]);
            return rest_ensure_response(['ok' => true, 'name' => $user->display_name]);
        },
    ]);

    register_rest_route(KN_NS, '/auth/google', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $req) {
            $origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
            $host = wp_parse_url(home_url(), PHP_URL_HOST);
            if ($origin && wp_parse_url($origin, PHP_URL_HOST) !== $host) {
                return new WP_Error('csrf_origin', 'Invalid origin', ['status' => 403]);
            }
            $ip = trim(explode(',', (string) ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'))[0]);
            $rl_k = 'kn_rl_auth_' . md5($ip);
            $cnt = (int) get_transient($rl_k);
            if ($cnt >= 15) return new WP_Error('rate_limited', '請求過於頻繁，請稍後再試', ['status' => 429]);
            set_transient($rl_k, $cnt + 1, 60);
            $b = $req->get_json_params();
            $tok = trim((string) ($b['id_token'] ?? ''));
            if (!$tok) return new WP_Error('missing', 'Missing id_token', ['status' => 400]);
            $res = wp_remote_get('https://oauth2.googleapis.com/tokeninfo?id_token=' . rawurlencode($tok), ['timeout' => 10]);
            if (is_wp_error($res) || wp_remote_retrieve_response_code($res) !== 200) {
                return new WP_Error('invalid_token', 'Invalid Google token', ['status' => 401]);
            }
            $info = json_decode(wp_remote_retrieve_body($res), true);
            $expected_aud = '873820390185-0e63kcff6jbmjbe8te3o6novh9c1o3gn.apps.googleusercontent.com';
            if (!is_array($info) || ($info['aud'] ?? '') !== $expected_aud || empty($info['email']) || ($info['email_verified'] ?? '') !== 'true' && $info['email_verified'] !== true) {
                return new WP_Error('invalid_claims', 'Google token verification failed', ['status' => 401]);
            }
            $email = sanitize_email($info['email']);
            $user = get_user_by('email', $email);
            if (!$user) {
                $base = sanitize_user(strstr($email, '@', true) ?: 'member', true);
                $login = $base;
                $i = 1;
                while (username_exists($login)) { $login = $base . ($i++); }
                $uid = wp_create_user($login, wp_generate_password(24, true, true), $email);
                if (is_wp_error($uid)) return $uid;
                wp_update_user(['ID' => $uid, 'display_name' => sanitize_text_field($info['name'] ?? $login)]);
                if (!empty($info['picture'])) {
                    update_user_meta($uid, 'kn_google_avatar', esc_url_raw($info['picture']));
                    update_user_meta($uid, 'kn_avatar_mode', 'google');
                }
                $user = get_user_by('id', $uid);
            } elseif (!empty($info['picture'])) {
                update_user_meta($user->ID, 'kn_google_avatar', esc_url_raw($info['picture']));
            }
            wp_set_current_user($user->ID);
            wp_set_auth_cookie($user->ID, true, is_ssl());
            return rest_ensure_response(['ok' => true, 'name' => $user->display_name]);
        },
    ]);

    register_rest_route(KN_NS, '/logout', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => function () {
            if (is_user_logged_in()) wp_logout();
            return rest_ensure_response(['ok' => true]);
        },
    ]);

    register_rest_route(KN_NS, '/profile', [
        [
            'methods' => 'GET',
            'permission_callback' => 'is_user_logged_in',
            'callback' => function () {
                $u = wp_get_current_user();
                return rest_ensure_response(array_merge([
                    'name' => $u->display_name,
                    'email' => $u->user_email,
                    'is_admin' => current_user_can('manage_options'),
                ], kn_resolve_avatar($u->ID)));
            },
        ],
        [
            'methods' => 'POST',
            'permission_callback' => 'is_user_logged_in',
            'callback' => function (WP_REST_Request $req) {
                $u = wp_get_current_user();
                $b = $req->get_json_params();
                $upd = ['ID' => $u->ID];
                if (isset($b['name'])) $upd['display_name'] = sanitize_text_field($b['name']);
                if (isset($b['email'])) {
                    $new_email = sanitize_email($b['email']);
                    if ($new_email && strcasecmp($new_email, $u->user_email) !== 0) {
                        if (!is_email($new_email)) {
                            return new WP_Error('bad_email', 'Email 格式不正確', ['status' => 400]);
                        }
                        $cred = trim((string) ($b['google_credential'] ?? ''));
                        if (!$cred) {
                            return new WP_Error('verify_required', '變更 Email 需先透過新信箱的 Google 帳號驗證', ['status' => 400]);
                        }
                        $res = wp_remote_get('https://oauth2.googleapis.com/tokeninfo?id_token=' . rawurlencode($cred), ['timeout' => 10]);
                        $info = !is_wp_error($res) ? json_decode(wp_remote_retrieve_body($res), true) : null;
                        if (empty($info['email']) || ($info['email_verified'] ?? '') !== 'true' || strcasecmp($info['email'], $new_email) !== 0) {
                            return new WP_Error('email_mismatch', 'Google 驗證信箱與輸入的新 Email 不符', ['status' => 400]);
                        }
                        if (defined('KN_GOOGLE_CLIENT_ID') && KN_GOOGLE_CLIENT_ID && ($info['aud'] ?? '') !== KN_GOOGLE_CLIENT_ID) {
                            return new WP_Error('bad_aud', 'Google 用戶端驗證失敗', ['status' => 403]);
                        }
                        $existing = email_exists($new_email);
                        if ($existing && (int) $existing !== (int) $u->ID) {
                            return new WP_Error('email_taken', '此 Email 已被其他 KaiNotes 帳號使用', ['status' => 409]);
                        }
                        $upd['user_email'] = $new_email;
                    }
                }
                wp_update_user($upd);
                if (isset($b['avatar_mode']) && in_array($b['avatar_mode'], ['google', 'gravatar', 'custom'], true)) {
                    update_user_meta($u->ID, 'kn_avatar_mode', $b['avatar_mode']);
                }
                if (isset($b['avatar'])) {
                    $av = trim((string) $b['avatar']);
                    if ($av === '') delete_user_meta($u->ID, 'kn_avatar');
                    else update_user_meta($u->ID, 'kn_avatar', esc_url_raw($av));
                }
                $u = get_userdata($u->ID);
                $av = kn_resolve_avatar($u->ID);
                return rest_ensure_response([
                    'ok' => true,
                    'name' => $u->display_name,
                    'email' => $u->user_email,
                    'avatar' => $av['avatar'],
                    'avatar_mode' => $av['avatar_mode'],
                ]);
            },
        ],
        [
            'methods' => 'DELETE',
            'permission_callback' => 'is_user_logged_in',
            'callback' => function () {
                $u = wp_get_current_user();
                if (user_can($u->ID, 'manage_options')) {
                    return new WP_Error('forbidden', '管理員帳號無法自行刪除', ['status' => 403]);
                }
                require_once ABSPATH . 'wp-admin/includes/user.php';
                $uid = $u->ID;
                wp_logout();
                wp_delete_user($uid);
                return rest_ensure_response(['ok' => true]);
            },
        ],
    ]);

    register_rest_route(KN_NS, '/terms', [
        [
            'methods' => 'GET',
            'permission_callback' => function () { return current_user_can('manage_options'); },
            'callback' => function () {
                $gloss_f = KN_CORE_DIR . 'frontend/glossary.json';
                $base_gloss = file_exists($gloss_f) ? (json_decode(file_get_contents($gloss_f), true) ?: []) : [];
                $ov_stocks = get_option('kn_stocks_override', []);
                $ov_stocks_en = get_option('kn_stocks_en_override', []);
                $ov_stocks_nat = get_option('kn_stocks_native_override', []);
                $ov_gloss = get_option('kn_glossary_override', null);
                return rest_ensure_response([
                    'stocks' => is_array($ov_stocks) ? $ov_stocks : new stdClass(),
                    'stocks_en' => is_array($ov_stocks_en) ? $ov_stocks_en : new stdClass(),
                    'stocks_native' => is_array($ov_stocks_nat) ? $ov_stocks_nat : new stdClass(),
                    'glossary' => is_array($ov_gloss) && !empty($ov_gloss) ? $ov_gloss : $base_gloss,
                    'copy_enabled' => (bool) get_option('kn_copy_enabled', false),
                ]);
            },
        ],
        [
            'methods' => 'POST',
            'permission_callback' => function () { return current_user_can('manage_options'); },
            'callback' => function (WP_REST_Request $req) {
                $body = $req->get_json_params();
                $replace = !empty($body['replace']);
                if (isset($body['stocks']) && is_array($body['stocks'])) {
                    $cur = $replace ? [] : (get_option('kn_stocks_override', []) ?: []);
                    update_option('kn_stocks_override', $body['stocks'] + $cur, false);
                }
                if (isset($body['stocks_en']) && is_array($body['stocks_en'])) {
                    $cur_en = $replace ? [] : (get_option('kn_stocks_en_override', []) ?: []);
                    update_option('kn_stocks_en_override', $body['stocks_en'] + $cur_en, false);
                }
                if (isset($body['stocks_native']) && is_array($body['stocks_native'])) {
                    $cur_nat = $replace ? [] : (get_option('kn_stocks_native_override', []) ?: []);
                    update_option('kn_stocks_native_override', $body['stocks_native'] + $cur_nat, false);
                }
                if (isset($body['glossary']) && is_array($body['glossary'])) {
                    update_option('kn_glossary_override', $body['glossary'], false);
                    @file_put_contents(KN_CORE_DIR . 'frontend/glossary.json', wp_json_encode($body['glossary'], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
                }
                if (isset($body['copy_enabled'])) {
                    update_option('kn_copy_enabled', (bool) $body['copy_enabled']);
                }
                return rest_ensure_response(['ok' => true]);
            },
        ],
    ]);

    register_rest_route(KN_NS, '/me', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function () {
            return rest_ensure_response(kn_get_member_info());
        },
    ]);

    register_rest_route(KN_NS, '/quotes', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function () {
            return rest_ensure_response(['asof' => gmdate('c'), 'd' => new stdClass()]);
        },
    ]);
});

/**
 * Security headers & AI scraper blocking.
 */
add_action('send_headers', function () {
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: SAMEORIGIN');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
    header('X-Robots-Tag: noai, noimageai');
});
add_filter('rest_post_dispatch', function ($result) {
    if ($result instanceof WP_HTTP_Response) {
        $result->header('X-Content-Type-Options', 'nosniff');
        $result->header('X-Robots-Tag', 'noai, noimageai');
    }
    return $result;
});
add_filter('robots_txt', function ($output) {
    $bots = ['GPTBot', 'ChatGPT-User', 'CCBot', 'anthropic-ai', 'Claude-Web', 'Google-Extended', 'Bytespider', 'PerplexityBot', 'Applebot-Extended'];
    $extra = "\n";
    foreach ($bots as $b) {
        $extra .= "User-agent: {$b}\nDisallow: /\n\n";
    }
    return $output . $extra;
});

/**
 * Serve KaiNotes frontend shell on home and /notes/{id} with SSR SEO meta.
 */
add_action('template_redirect', function () {
    if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST)) {
        return;
    }
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
        wp_redirect($_SERVER['REQUEST_URI'] ?? '/', 303);
        exit;
    }

    $is_home = is_front_page() || is_home();
    $is_note = is_singular('kn_note');
    $req_path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
    if (preg_match('#^/social-financial-notes/?$#', $req_path)) {
        wp_redirect(untrailingslashit(home_url()) . '/social/financial', 301);
        exit;
    }
    if (preg_match('#^/notes?(/|$)#', $req_path)) {
        wp_redirect(untrailingslashit(home_url()) . '/404', 302);
        exit;
    }
    if (preg_match('#^/((?:pod|soc|wk|tut|tr|br)-[a-zA-Z0-9_-]+)/?$#', $req_path, $m)) {
        $qs = !empty($_SERVER['QUERY_STRING']) ? '?' . $_SERVER['QUERY_STRING'] : '';
        wp_redirect(untrailingslashit(home_url()) . '/article/' . $m[1] . $qs, 301);
        exit;
    }
    $is_spa = (bool) preg_match('#^/(article|articles|podcast|social|weekly|stock|show|type|bookmarks|social-financial-notes|404|admin/terms|admin/analytics|account|login|terms|privacy)(/|$)#', $req_path);
    if (!$is_home && !$is_note && !$is_spa) {
        if (is_404()) {
            wp_redirect(untrailingslashit(home_url()) . '/404', 302);
            exit;
        }
        return;
    }
    if ($is_spa) {
        remove_action('template_redirect', 'redirect_canonical');
        if (is_404()) {
            status_header(200);
        }
    }

    $html_path = KN_CORE_DIR . 'frontend/index.html';
    if (!file_exists($html_path)) {
        return;
    }

    $html = file_get_contents($html_path);
    $v_css = @filemtime(KN_CORE_DIR . 'frontend/styles.css') ?: '1';
    $v_js  = @filemtime(KN_CORE_DIR . 'frontend/app.js') ?: '1';
    $html = str_replace(
        ['/frontend/styles.css"', '/frontend/app.js"'],
        ['/frontend/styles.css?v=' . $v_css . '"', '/frontend/app.js?v=' . $v_js . '"'],
        $html
    );
    $site_url = untrailingslashit(home_url());
    $api_cfg = [
        'base' => $site_url . '/wp-json/' . KN_NS,
        'stocks' => get_option('kn_stocks_override', []) ?: new stdClass(),
        'stocks_en' => get_option('kn_stocks_en_override', []) ?: new stdClass(),
        'paths' => [
            'notes' => '/notes',
            'note' => '/notes/{id}',
            'quotes' => '/quotes?symbols={symbols}',
            'me' => '/me',
        ],
        'links' => [
            'login' => wp_login_url(),
            'logout' => wp_logout_url($site_url),
            'subscribe' => $site_url . '/shop',
            'profile' => $site_url . '/my-account',
            'billing' => $site_url . '/my-account/subscriptions',
            'threads' => '',
            'telegram' => '',
        ],
        'canonical' => $site_url,
        'nonce' => wp_create_nonce('wp_rest'),
        'umami_website_id' => defined('KN_UMAMI_WEBSITE_ID') ? KN_UMAMI_WEBSITE_ID : '',
        'umami_url' => 'https://analytics.kainotes.app',
    ];

    $html = preg_replace(
        '/const KN_API=\{.*?\};/s',
        'const KN_API=' . wp_json_encode($api_cfg, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . ';',
        $html,
        1
    );

    $req_path = trim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH), '/');
    if ($is_note) {
        $post = get_queried_object();
        $meta = kn_note_meta($post);
        $title = esc_html($meta['title'] . '｜KaiNotes');
        $desc = esc_attr($meta['excerpt']);
        $canon = esc_url($site_url . '/article/' . $meta['id']);
        $seo = "<title>{$title}</title>\n"
            . "<meta name=\"description\" content=\"{$desc}\">\n"
            . "<link rel=\"canonical\" href=\"{$canon}\">\n"
            . "<meta property=\"og:type\" content=\"article\">\n"
            . "<meta property=\"og:title\" content=\"" . esc_attr($meta['title']) . "\">\n"
            . "<meta property=\"og:description\" content=\"{$desc}\">\n"
            . "<meta property=\"og:url\" content=\"{$canon}\">\n";
        $html = preg_replace('/<title>.*?<\/title>/s', $seo, $html, 1);
    } elseif ($req_path === 'privacy') {
        $seo = "<title>Privacy Policy｜隱私權條款｜KaiNotes</title>\n<meta name=\"description\" content=\"KaiNotes Privacy Policy: how KaiNotes collects, uses, and protects your data and Google Sign-In information.\">\n";
        $html = preg_replace('/<title>.*?<\/title>/s', $seo, $html, 1);
        $ssr = '<div class="article"><article class="col"><h1 class="a-title">Privacy Policy｜隱私權條款</h1><div class="body"><div class="card">'
            . '<p>KaiNotes (https://kainotes.app) is a public financial and knowledge notes platform that organizes Podcast episodes, social finance digests, and weekly market reports. We comply with the Google API Services User Data Policy, including Limited Use requirements.</p>'
            . '<h2>1. Information We Collect</h2><ul><li><strong>Google Account Information (OAuth 2.0)</strong>: When you sign in with Google, we request only minimal scopes (openid, email, profile) to obtain your email address, display name, and profile picture URL. We never access your Google Drive, Gmail, or contacts.</li><li><strong>User Preferences & Security Logs</strong>: Bookmarks, theme preferences, hashed IP addresses for rate limiting/DDoS protection, and essential authentication cookies.</li></ul>'
            . '<h2>2. How We Use Information & Limited Use</h2><ul><li>Used solely for authentication, maintaining your session, and syncing bookmarks. We never sell personal data, use it for ads, or train third-party AI models.</li></ul>'
            . '<h2>3. Data Deletion & Contact</h2><p>To request account or data deletion, contact <a href="mailto:contact@kainotes.app">contact@kainotes.app</a>.</p>'
            . '</div></div></article></div>';
        $html = str_replace('<p class="sub" style="padding-top:24px">載入中…</p>', $ssr, $html);
    } elseif ($req_path === 'terms') {
        $seo = "<title>使用條款｜KaiNotes</title>\n<meta name=\"description\" content=\"KaiNotes 使用條款與非投資建議聲明。\">\n";
        $html = preg_replace('/<title>.*?<\/title>/s', $seo, $html, 1);
        $ssr = '<div class="article"><article class="col"><h1 class="a-title">使用條款 Terms of Service</h1><div class="body"><div class="card">'
            . '<p>歡迎使用 KaiNotes（https://kainotes.app）。本服務提供 AI 輔助整理之公開 Podcast 筆記、社群財經焦點與財經週報閱讀服務。</p>'
            . '<h2>1. 非投資建議聲明</h2><p>本站內容僅供資訊參考與研究學習，不構成任何投資買賣建議。</p>'
            . '<h2>2. 禁止不當使用與合規聲明</h2><p>嚴禁自動化爬蟲、DDoS、CSRF、注入攻擊及任何未經同意的私密影像（NCII）或違反《Google API 服務條款》之行為。</p>'
            . '</div></div></article></div>';
        $html = str_replace('<p class="sub" style="padding-top:24px">載入中…</p>', $ssr, $html);
    } else {
        $seo = "<title>KaiNotes｜AI 財經與 Podcast 筆記整理平台</title>\n"
            . "<meta name=\"description\" content=\"KaiNotes 是一個便利、精確且即時的財經與知識筆記平台，豐富收錄精選 Podcast 重點整理、X 社群財經焦點與財經週報共識，助你快速掌握市場脈動。\">\n"
            . "<meta property=\"og:site_name\" content=\"KaiNotes\">\n";
        $html = preg_replace('/<title>.*?<\/title>/s', $seo, $html, 1);
    }

    status_header(200);
    header('Content-Type: text/html; charset=utf-8');
    echo $html;
    exit;
}, 1);
