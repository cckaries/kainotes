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
        'rewrite' => ['slug' => 'notes', 'with_front' => false],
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
        $plain = trim(preg_replace('/[*_`#\[\]]+/', '', $ex[1]));
        $meta['excerpt'] = mb_substr($plain, 0, 180);
    }

    return ['meta' => $meta, 'body' => $body];
}

/**
 * Server-side paywall trimmer: removes paid sections based on access.free_until.
 */
function kn_trim_markdown(string $raw, string $free_until): string {
    if ($free_until === 'none' || $free_until === '') {
        return $raw;
    }

    $parsed = kn_parse_markdown($raw);
    $body = $parsed['body'];
    $parts = preg_split('/(?=^##\s+)/m', $body, -1, PREG_SPLIT_NO_EMPTY);
    $kept = [];

    foreach ($parts as $sec) {
        $kept[] = $sec;
        if ($free_until === 'summary' && preg_match('/^##\s+.*\{#summary\}/m', $sec)) {
            break;
        }
        if ($free_until === 'key-data' && preg_match('/^##\s+.*\{#key-data\}/m', $sec)) {
            break;
        }
    }

    $head = '';
    if (preg_match('/^(---\n.*?\n---\n)/s', str_replace(["\r\n", "\r"], "\n", $raw), $hm)) {
        $head = $hm[1];
    }

    return $head . implode('', $kept);
}

/**
 * Determine current user's membership status.
 */
function kn_get_member_info(): array {
    if (!is_user_logged_in()) {
        return ['member' => 'guest'];
    }

    $user = wp_get_current_user();
    if (user_can($user, 'manage_options')) {
        return [
            'member' => 'admin',
            'name' => $user->display_name,
            'avatar' => get_avatar_url($user->ID, ['size' => 120]),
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

    return [
        'member' => $is_active ? 'member' : 'guest',
        'name' => $user->display_name,
        'avatar' => get_avatar_url($user->ID, ['size' => 120]),
        'plan' => $is_active ? '月訂閱' : '',
        'next_charge' => $next_charge,
    ];
}

/**
 * Build NoteMeta array from a kn_note post.
 */
function kn_note_meta(WP_Post $post): array {
    $tickers = get_post_meta($post->ID, '_kn_tickers', true);
    return [
        'id' => $post->post_name,
        'type' => get_post_meta($post->ID, '_kn_type', true) ?: 'podcast-notes',
        'topic' => get_post_meta($post->ID, '_kn_topic', true) ?: '',
        'title' => $post->post_title,
        'series' => get_post_meta($post->ID, '_kn_series', true) ?: '',
        'host' => get_post_meta($post->ID, '_kn_host', true) ?: '',
        'published_at' => get_post_meta($post->ID, '_kn_published_at', true) ?: get_the_date('c', $post),
        'coverage' => get_post_meta($post->ID, '_kn_coverage', true) ?: '',
        'source_url' => get_post_meta($post->ID, '_kn_source_url', true) ?: '',
        'show_cover' => get_post_meta($post->ID, '_kn_show_cover', true) ?: '',
        'tickers' => is_array($tickers) ? $tickers : [],
        'free_until' => get_post_meta($post->ID, '_kn_free_until', true) ?: 'key-data',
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
                    'posts_per_page' => 100,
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
                    'post_date' => !empty($m['published_at']) ? gmdate('Y-m-d H:i:s', strtotime($m['published_at'])) : current_time('mysql'),
                ];

                if ($existing) {
                    $post_data['ID'] = $existing->ID;
                    $post_id = wp_update_post($post_data, true);
                } else {
                    $post_id = wp_insert_post($post_data, true);
                }

                if (is_wp_error($post_id)) {
                    return $post_id;
                }

                update_post_meta($post_id, '_kn_markdown', $raw);
                update_post_meta($post_id, '_kn_type', $m['type'] ?? 'podcast-notes');
                update_post_meta($post_id, '_kn_topic', $m['topic'] ?? '');
                update_post_meta($post_id, '_kn_series', $m['series'] ?? '');

                // Auto-learn stock names into tw-stocks.json
                $stocks_f = KN_CORE_DIR . 'frontend/tw-stocks.json';
                $stock_map = file_exists($stocks_f) ? (json_decode(file_get_contents($stocks_f), true) ?: []) : [];
                $non_stock = ['AI','API','AR','ASIC','B2B','B2C','CEO','CFO','COO','CPI','CPU','DRAM','EBITDA','EPS','ETF','EV','FED','FOMC','GDP','GPU','HBM','IPO','LLM','NDR','OEM','ODM','PE','PEG','PMI','ROI','SaaS','TPU','US','USD','VR','YOY'];
                $learned = false;
                if (preg_match_all('/([\x{4e00}-\x{9fff}A-Za-z0-9&.\- ]{2,24}?)\s*\(([A-Z]{1,5}|\d{4,6}\.[A-Z]{1,3}|\d{4})\)/u', $raw, $ms, PREG_SET_ORDER)) {
                    foreach ($ms as $hit) {
                        $nm = trim(preg_replace('/^(?:[*•\-\s:：]+|(?:和|與|及|因|根據|投資|劍指|對|如|像)\s+)+/u', '', $hit[1]));
                        $cd = $hit[2];
                        if ($nm && mb_strlen($nm) <= 12 && !in_array($cd, $non_stock, true) && !isset($stock_map[$cd])) {
                            $stock_map[$cd] = $nm;
                            $learned = true;
                        }
                    }
                }
                if ($learned) {
                    file_put_contents($stocks_f, wp_json_encode($stock_map, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
                }
                update_post_meta($post_id, '_kn_host', $m['host'] ?? '');
                update_post_meta($post_id, '_kn_published_at', $m['published_at'] ?? get_the_date('c', $post_id));
                update_post_meta($post_id, '_kn_coverage', $m['coverage'] ?? '');
                update_post_meta($post_id, '_kn_source_url', esc_url_raw($m['source_url'] ?? ''));
                update_post_meta($post_id, '_kn_show_cover', esc_url_raw($m['show_cover'] ?? ''));
                update_post_meta($post_id, '_kn_tickers', $m['tickers'] ?? []);
                update_post_meta($post_id, '_kn_free_until', $m['free_until'] ?? 'key-data');
                update_post_meta($post_id, '_kn_excerpt', $m['excerpt'] ?? '');

                return rest_ensure_response(['id' => $slug, 'post_id' => $post_id]);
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
            $free_until = (string) (get_post_meta($post->ID, '_kn_free_until', true) ?: 'key-data');
            $me = kn_get_member_info();

            $gated = false;
            $client_ip = trim(explode(',', (string) ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'))[0]);
            if ($me['member'] === 'guest') {
                $ip_key = 'kn_ip_v_' . md5($client_ip);
                $views = get_transient($ip_key);
                if (!is_array($views)) $views = [];
                if (!in_array($slug, $views, true)) {
                    if (count($views) < 5) {
                        $views[] = $slug;
                        set_transient($ip_key, $views, DAY_IN_SECONDS);
                    } else {
                        $raw = kn_trim_markdown($raw, $free_until);
                        $gated = true;
                    }
                }
            }

            return rest_ensure_response([
                'id' => $slug,
                'markdown' => $raw,
                'gated' => $gated,
                'copy_enabled' => (bool) get_option('kn_copy_enabled', false),
            ]);
        },
    ]);

    register_rest_route(KN_NS, '/track', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $req) {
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
            $stats = get_option('kn_stats', ['days' => [], 'months' => [], 'notes' => []]);
            $today = current_time('Y-m-d');
            $mon = current_time('Y-m');
            $days_out = [];
            foreach (($stats['days'] ?? []) as $k => $v) {
                $days_out[$k] = [
                    'pv' => (int) ($v['pv'] ?? 0),
                    'uv' => count($v['uv'] ?? []),
                    'share' => (int) ($v['share'] ?? 0),
                    'bookmark' => (int) ($v['bookmark'] ?? 0),
                    'login' => (int) ($v['login'] ?? 0),
                ];
            }
            $notes_out = [];
            foreach (($stats['notes'] ?? []) as $k => $v) {
                $notes_out[$k] = [
                    'pv' => (int) ($v['pv'] ?? 0),
                    'uv' => count($v['uv'] ?? []),
                    'share' => (int) ($v['share'] ?? 0),
                    'bookmark' => (int) ($v['bookmark'] ?? 0),
                ];
            }
            return rest_ensure_response([
                'dau' => count($stats['days'][$today]['uv'] ?? []),
                'mau' => count($stats['months'][$mon] ?? []),
                'days' => $days_out,
                'notes' => $notes_out,
            ]);
        },
    ]);

    register_rest_route(KN_NS, '/login', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $req) {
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
            $b = $req->get_json_params();
            $tok = trim((string) ($b['id_token'] ?? ''));
            if (!$tok) return new WP_Error('missing', 'Missing id_token', ['status' => 400]);
            $res = wp_remote_get('https://oauth2.googleapis.com/tokeninfo?id_token=' . rawurlencode($tok), ['timeout' => 10]);
            if (is_wp_error($res) || wp_remote_retrieve_response_code($res) !== 200) {
                return new WP_Error('invalid_token', 'Invalid Google token', ['status' => 401]);
            }
            $info = json_decode(wp_remote_retrieve_body($res), true);
            $expected_aud = '292042011614-t5mr8148v14qrvug83sfanhid5i2bs8j.apps.googleusercontent.com';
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
                if (!empty($info['picture'])) update_user_meta($uid, 'kn_avatar', esc_url_raw($info['picture']));
                $user = get_user_by('id', $uid);
            } elseif (!empty($info['picture']) && !get_user_meta($user->ID, 'kn_avatar', true)) {
                update_user_meta($user->ID, 'kn_avatar', esc_url_raw($info['picture']));
            }
            wp_set_current_user($user->ID);
            wp_set_auth_cookie($user->ID, true, is_ssl());
            return rest_ensure_response(['ok' => true, 'name' => $user->display_name]);
        },
    ]);

    register_rest_route(KN_NS, '/auth/magic/send', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $req) {
            $b = $req->get_json_params();
            $email = strtolower(sanitize_email($b['email'] ?? ''));
            if (!$email || !is_email($email)) {
                return new WP_Error('bad_email', '請輸入有效的 Email 地址', ['status' => 400]);
            }
            $client_ip = trim(explode(',', (string) ($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'))[0]);
            $rl_ip = 'kn_ml_rl_ip_' . md5($client_ip);
            $rl_em = 'kn_ml_rl_em_' . md5($email);
            if (get_transient($rl_ip) || get_transient($rl_em)) {
                return new WP_Error('rate_limited', '請求過於頻繁，請稍候 60 秒再試', ['status' => 429]);
            }
            $api_key = getenv('RESEND_API_KEY') ?: ($_ENV['RESEND_API_KEY'] ?? get_option('kn_resend_api_key', ''));
            $from_email = getenv('RESEND_FROM_EMAIL') ?: ($_ENV['RESEND_FROM_EMAIL'] ?? get_option('kn_resend_from', 'KaiNotes <noreply@kainotes.app>'));
            if (!$api_key) {
                return new WP_Error('not_configured', '尚未設定 RESEND_API_KEY', ['status' => 500]);
            }
            $raw_token = bin2hex(random_bytes(32));
            $tok_hash = hash('sha256', $raw_token);
            set_transient('kn_ml_tok_' . $tok_hash, ['email' => $email], 15 * MINUTE_IN_SECONDS);
            set_transient($rl_ip, 1, 60);
            set_transient($rl_em, 1, 60);

            $verify_url = home_url('/auth/magic?token=' . rawurlencode($raw_token));
            $safe_url = esc_url($verify_url);
            $html = '<!doctype html><html><head><meta charset="utf-8"><meta name="color-scheme" content="light dark"><style>
              body{margin:0;padding:24px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#f5f5f7;color:#1d1d1f}
              .card{max-width:480px;margin:0 auto;background:#ffffff;border-radius:16px;padding:32px 28px;border:1px solid #e5e5ea}
              .btn{display:inline-block;margin:20px 0;padding:12px 24px;border-radius:999px;background:#7c5dfa;color:#ffffff!important;text-decoration:none;font-weight:600;font-size:15px}
              .muted{color:#6e6e73;font-size:13px;line-height:1.6;word-break:break-all}
              @media(prefers-color-scheme:dark){
                body{background:#141414;color:#f5f5f7}
                .card{background:#1f1f21;border-color:#2c2c2e}
                .muted{color:#a1a1a6}
              }
            </style></head><body><div class="card">
              <h2 style="margin:0 0 12px;font-size:20px">登入 KaiNotes</h2>
              <p style="margin:0 0 8px;font-size:15px;line-height:1.6">點擊下方按鈕即可直接登入你的 KaiNotes 帳號（連結將於 <strong>15 分鐘</strong>後失效，且僅限使用一次）：</p>
              <a class="btn" href="' . $safe_url . '">登入 KaiNotes</a>
              <p class="muted">若按鈕無法點擊，請複製以下網址貼到瀏覽器開啟：<br>' . $safe_url . '</p>
              <p class="muted" style="margin-top:16px">若你未曾要求此登入連結，請忽略這封信件。</p>
            </div></body></html>';

            $res = wp_remote_post('https://api.resend.com/emails', [
                'timeout' => 12,
                'headers' => [
                    'Authorization' => 'Bearer ' . $api_key,
                    'Content-Type' => 'application/json',
                ],
                'body' => wp_json_encode([
                    'from' => $from_email,
                    'to' => [$email],
                    'subject' => '登入 KaiNotes｜魔法登入連結',
                    'html' => $html,
                    'text' => "請點擊以下連結登入 KaiNotes（15 分鐘內有效，僅限使用一次）：\n\n" . $verify_url . "\n",
                ]),
            ]);
            if (is_wp_error($res) || wp_remote_retrieve_response_code($res) >= 300) {
                delete_transient('kn_ml_tok_' . $tok_hash);
                return new WP_Error('mail_failed', '寄送登入信失敗，請稍後再試', ['status' => 502]);
            }
            return rest_ensure_response(['ok' => true]);
        },
    ]);

    register_rest_route(KN_NS, '/auth/magic/verify', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => function (WP_REST_Request $req) {
            $b = $req->get_json_params();
            $raw_token = trim((string) ($b['token'] ?? ''));
            if (!preg_match('/^[a-f0-9]{64}$/', $raw_token)) {
                return new WP_Error('invalid_token', '登入連結無效或格式錯誤', ['status' => 400]);
            }
            $tkey = 'kn_ml_tok_' . hash('sha256', $raw_token);
            $payload = get_transient($tkey);
            // Single-use: delete immediately upon lookup
            delete_transient($tkey);
            if (!is_array($payload) || empty($payload['email'])) {
                return new WP_Error('expired_token', '登入連結已過期或已使用，請重新寄送', ['status' => 401]);
            }
            $email = sanitize_email($payload['email']);
            $user = get_user_by('email', $email);
            if (!$user) {
                $base = sanitize_user(strstr($email, '@', true) ?: 'member', true);
                $login = $base;
                $i = 1;
                while (username_exists($login)) { $login = $base . ($i++); }
                $uid = wp_create_user($login, wp_generate_password(24, true, true), $email);
                if (is_wp_error($uid)) return $uid;
                wp_update_user(['ID' => $uid, 'display_name' => $login]);
                $user = get_user_by('id', $uid);
            }
            wp_set_current_user($user->ID);
            wp_set_auth_cookie($user->ID, true, is_ssl());
            return rest_ensure_response(['ok' => true, 'name' => $user->display_name]);
        },
    ]);

    register_rest_route(KN_NS, '/profile', [
        [
            'methods' => 'GET',
            'permission_callback' => 'is_user_logged_in',
            'callback' => function () {
                $u = wp_get_current_user();
                return rest_ensure_response([
                    'name' => $u->display_name,
                    'email' => $u->user_email,
                    'avatar' => get_user_meta($u->ID, 'kn_avatar', true) ?: get_avatar_url($u->ID),
                ]);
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
                if (isset($b['email']) && is_email($b['email'])) $upd['user_email'] = sanitize_email($b['email']);
                wp_update_user($upd);
                if (isset($b['avatar'])) update_user_meta($u->ID, 'kn_avatar', esc_url_raw($b['avatar']));
                return rest_ensure_response(['ok' => true]);
            },
        ],
    ]);

    register_rest_route(KN_NS, '/terms', [
        [
            'methods' => 'GET',
            'permission_callback' => function () { return current_user_can('manage_options'); },
            'callback' => function () {
                $stocks_f = KN_CORE_DIR . 'frontend/tw-stocks.json';
                $gloss_f = KN_CORE_DIR . 'frontend/glossary.json';
                $base_stocks = file_exists($stocks_f) ? (json_decode(file_get_contents($stocks_f), true) ?: []) : [];
                $base_gloss = file_exists($gloss_f) ? (json_decode(file_get_contents($gloss_f), true) ?: []) : [];
                return rest_ensure_response([
                    'stocks' => array_merge($base_stocks, get_option('kn_stocks_override', []) ?: []),
                    'glossary' => array_merge($base_gloss, get_option('kn_glossary_override', []) ?: []),
                    'copy_enabled' => (bool) get_option('kn_copy_enabled', false),
                ]);
            },
        ],
        [
            'methods' => 'POST',
            'permission_callback' => function () { return current_user_can('manage_options'); },
            'callback' => function (WP_REST_Request $req) {
                $body = $req->get_json_params();
                if (isset($body['stocks']) && is_array($body['stocks'])) {
                    update_option('kn_stocks_override', $body['stocks'], false);
                    @file_put_contents(KN_CORE_DIR . 'frontend/tw-stocks.json', wp_json_encode($body['stocks'], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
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
 * Serve KaiNotes frontend shell on home and /notes/{id} with SSR SEO meta.
 */
add_action('template_redirect', function () {
    if (is_admin() || wp_doing_ajax() || (defined('REST_REQUEST') && REST_REQUEST)) {
        return;
    }

    $is_home = is_front_page() || is_home();
    $is_note = is_singular('kn_note');
    $req_path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
    if (preg_match('#^/((?:pod|soc|wk|tr|br)-[a-zA-Z0-9_-]+)/?$#', $req_path, $m)) {
        wp_redirect($site_url = untrailingslashit(home_url()) . '/notes/' . $m[1] . '/', 302);
        exit;
    }
    $is_spa = (bool) preg_match('#^/(note|notes|stock|show|type|bookmarks|social-financial-notes|404|admin/terms|admin/analytics|profile|login|terms|privacy)(/|$)#', $req_path);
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
    $site_url = untrailingslashit(home_url());
    $api_cfg = [
        'base' => $site_url . '/wp-json/' . KN_NS,
        'stocks' => get_option('kn_stocks_override', []) ?: new stdClass(),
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
    ];

    $html = preg_replace(
        '/const KN_API=\{.*?\};/s',
        'const KN_API=' . wp_json_encode($api_cfg, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . ';',
        $html,
        1
    );

    if ($is_note) {
        $post = get_queried_object();
        $meta = kn_note_meta($post);
        $title = esc_html($meta['title'] . '｜KaiNotes');
        $desc = esc_attr($meta['excerpt']);
        $canon = esc_url($site_url . '/notes/' . $meta['id']);
        $seo = "<title>{$title}</title>\n"
            . "<meta name=\"description\" content=\"{$desc}\">\n"
            . "<link rel=\"canonical\" href=\"{$canon}\">\n"
            . "<meta property=\"og:type\" content=\"article\">\n"
            . "<meta property=\"og:title\" content=\"" . esc_attr($meta['title']) . "\">\n"
            . "<meta property=\"og:description\" content=\"{$desc}\">\n"
            . "<meta property=\"og:url\" content=\"{$canon}\">\n";
        $html = preg_replace('/<title>.*?<\/title>/s', $seo, $html, 1);
    }

    status_header(200);
    header('Content-Type: text/html; charset=utf-8');
    echo $html;
    exit;
});
