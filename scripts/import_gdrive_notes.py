#!/usr/bin/env python3
"""
Import KaiNotes Google Docs (ONLY from Notes folders + Financial Weekly)
into WordPress via POST /wp-json/kainotes/v1/notes.

Usage:
  export WP_APP_PASS="<your_wp_app_password>"
  python3 scripts/import_gdrive_notes.py --limit 1 --dry-run
  python3 scripts/import_gdrive_notes.py --limit 1
  python3 scripts/import_gdrive_notes.py
"""
import argparse
import base64
import json
import os
import re
import subprocess
import tempfile
import urllib.error
import urllib.request

# Strictly scoped to KaiNotes Notes folders (Transcript & Metadata excluded)
SOURCES = [
    ("podcast-notes", "1t19PZB6xIYm9ZFVcu9LIOJXsuXXDPrqC"),     # KaiNotes/🎧 Podcast/Notes
    ("social-digest", "1H9D5vScQHH0DhuYNe27JLS4GEcB4hJKz"),     # KaiNotes/📰 Social/Notes
    ("financial-weekly", "1H-1QpBMikSPj0QBv0m_ZDNqwH5h2_mNV"),  # KaiNotes/🔬 Financial Weekly
]

DOC_MIME = "application/vnd.google-apps.document"
FOLDER_MIME = "application/vnd.google-apps.folder"


def run_gdrive_json(args):
    out = subprocess.check_output(["gdrive", "readonly", *args, "--json"], text=True)
    return json.loads(out)


def collect_docs(folder_id, note_type):
    items = run_gdrive_json(["ls", folder_id])
    docs = []
    for it in items:
        if it.get("mimeType") == FOLDER_MIME:
            docs.extend(collect_docs(it["id"], note_type))
        elif it.get("mimeType") == DOC_MIME:
            docs.append({**it, "note_type": note_type})
    return docs


def clean_gdoc_md(md):
    md = md.replace("\\-", "-").replace("\\|", "|")
    out = []
    for ln in md.splitlines():
        s = ln.strip()
        if s in ("Gooaye Notes", "-") or re.match(r"^(Episode No\.|Creator:|Date:|# 📝|# 📰|# \*\*|\*\*EP\d+|##### )", s):
            continue
        s = re.sub(r"^(#{2,4})\s+\*\*(.+?)\*\*\s*$", r"\1 \2", s)
        s = re.sub(r"^⏺\s*", "## ", s)
        for zh_sec, sec_id in (("投資策略", "strategy"), ("生活觀點", "life"), ("笑話", "joke"), ("書籍分享", "books"), ("複習與思考", "review")):
            if re.match(rf"^(?:##\s*)?[💡☕🎧🍎😄📚📋]?\s*{zh_sec}\s*$", s):
                s = f"## {zh_sec} {{#{sec_id}}}"
                break
        s = re.sub(r"^(?:####\s*)?[📈]\s*(看多|利多)\s*$", "### 利多", s)
        s = re.sub(r"^(?:####\s*)?[📉]\s*(看空|利空)\s*$", "### 利空", s)
        s = re.sub(r"^(?:####\s*)?[🤔⚖️]\s*(中立資訊|中立|分歧)\s*$", r"### \1", s).replace("### 中立資訊", "### 中立")
        s = re.sub(r"^####\s*[💡🤖]\s*(.+)$", r"### \1", s)
        s = re.sub(r"^\*\s+", "- ", s)
        out.append(s)
    return "\n".join(out).strip() + "\n"


def learn_stock_names(md, stock_map):
    # Match "Name (TICKER)" e.g. "Palantir (PLTR)", "輝達 (NVDA)", "台積電 (2330)"
    for m in re.finditer(r"([\u4e00-\u9fffA-Za-z0-9&.\- ]{2,24}?)\s*\(([A-Z]{1,5}|\d{4,5})\)", md):
        name = re.sub(r"^[*•\-\s:：]+", "", m.group(1)).strip()
        code = m.group(2).strip()
        if not name or len(name) > 20 or code in stock_map:
            continue
        if any(bad in name for bad in ("http", "例如", "如", "以及", "或", "與", "、", "，", "。")):
            continue
        stock_map[code] = name


def learn_glossary(md, glossary):
    # Extract "Term (Alias/Translation)" pairs & optional ": definition" from bullets
    terms = glossary.setdefault("terms", {})
    for m in re.finditer(r"([\u4e00-\u9fffA-Za-z0-9&./\- ]{2,28}?)\s*\(([A-Za-z0-9\u4e00-\u9fff&./\- ]{2,36})\)", md):
        left = re.sub(r"^[*•\-\s:：]+", "", m.group(1)).strip()
        right = m.group(2).strip()
        if not left or not right or re.fullmatch(r"[A-Z]{1,5}|\d{4,5}", right):
            continue
        if any(bad in left for bad in ("http", "例如", "如", "以及", "或", "與", "、", "，", "。")):
            continue
        if left not in terms:
            terms[left] = {"alias": right}
    for m in re.finditer(r"^\s*-\s*\*\*([^*：\n]{2,36})\*\*\s*[：:]\s*([^\n]{8,140})", md, re.M):
        head, desc = m.group(1).strip(), m.group(2).strip()
        if head in terms and "desc" not in terms[head]:
            terms[head]["desc"] = desc


def extract_meta(doc, md):
    name = doc["name"]
    note_type = doc["note_type"]
    lines = [ln.strip() for ln in md.splitlines() if ln.strip()]

    # Date: prefer YYYY/MM/DD HH:MM or YYYY/MM/DD in body/name, fallback to modifiedTime
    m_dt = re.search(r"(\d{4})/(\d{2})/(\d{2})(?:\s+(\d{2}):(\d{2}))?", md[:600] + " " + name)
    if m_dt:
        y, mo, d, hh, mm = m_dt.group(1), m_dt.group(2), m_dt.group(3), m_dt.group(4) or "12", m_dt.group(5) or "00"
        published_at = f"{y}-{mo}-{d}T{hh}:{mm}:00+08:00"
        ymd = f"{y}{mo}{d}"
    else:
        published_at = doc.get("modifiedTime", "2026-01-01T00:00:00Z")
        ymd = published_at[:10].replace("-", "")

    # Series, Host & Title
    series = ""
    episode = ""
    host = ""
    m_host = re.search(r"^(?:Creator:\s*|#####\s*)([^\n\d/]+?)(?:\s+\d{4}/|$)", md[:500], re.M)
    if m_host:
        host = m_host.group(1).strip()

    if note_type == "podcast-notes":
        m_ep = re.search(r"(?:Ep\.?|Episode No\.?)\s*(\d+)", name + " " + md[:300], re.I)
        if m_ep:
            episode = f"EP{m_ep.group(1)}"
        series = name.split(" Notes")[0].strip() if " Notes" in name else (lines[0].lstrip("#📝《》 ").strip() if lines else "Podcast")
        m_title = re.search(r"^\*\*(EP\d+\s*\|[^*\n]+)\*\*", md[:500], re.M)
        if m_title:
            title = m_title.group(1).strip()
        elif episode:
            title = episode
        else:
            title = name
        slug = re.sub(r"[^a-z0-9]+", "-", f"{series}-{episode or ymd}".lower()).strip("-")
        note_id = f"pod-{slug}-{ymd}"
    elif note_type == "social-digest":
        series = "社群焦點"
        title = name
        note_id = f"soc-{ymd}-{doc['id'][:6].lower()}"
    else:
        series = "財經週報"
        title = name
        note_id = f"wk-{ymd}-{doc['id'][:6].lower()}"

    # Tickers in parentheses e.g. (AAPL), (2330), (NVDA)
    raw_tks = re.findall(r"\(([A-Z]{1,5}|\d{4,5})\)", md)
    tickers = list(dict.fromkeys(raw_tks))[:12]

    # Strip existing frontmatter if any
    if md.startswith("---\n"):
        parts = md.split("---\n", 2)
        if len(parts) == 3:
            md = parts[2].lstrip()

    fm_lines = [
        "---",
        f"id: {note_id}",
        f"title: {json.dumps(title, ensure_ascii=False)}",
        f"type: {note_type}",
        f"series: {json.dumps(series, ensure_ascii=False)}",
        *( [f"host: {json.dumps(host, ensure_ascii=False)}"] if host else [] ),
        *( [f"episode: {episode}"] if episode else [] ),
        f"published_at: {published_at}",
        f"tickers: [{', '.join(tickers)}]",
        "---",
        "",
    ]
    return note_id, title, "\n".join(fm_lines) + md


def post_note(wp_url, wp_user, wp_pass, full_md):
    url = wp_url.rstrip("/") + "/wp-json/kainotes/v1/notes"
    token = base64.b64encode(f"{wp_user}:{wp_pass}".encode()).decode()
    req = urllib.request.Request(
        url,
        data=json.dumps({"markdown": full_md}, ensure_ascii=False).encode("utf-8"),
        headers={"Content-Type": "application/json", "Authorization": f"Basic {token}"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--wp-url", default="http://127.0.0.1:8088")
    ap.add_argument("--wp-user", default="scchang")
    ap.add_argument("--wp-pass", default=os.environ.get("WP_APP_PASS", ""))
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--from-dir", default="", help="Read pre-exported .md + manifest.json from local dir")
    args = ap.parse_args()

    if not args.dry_run and not args.wp_pass:
        raise SystemExit("請設定 WP_APP_PASS 環境變數或傳入 --wp-pass")

    stock_map_path = os.path.join(os.path.dirname(__file__), "..", "frontend", "tw-stocks.json")
    stock_map = json.load(open(stock_map_path, encoding="utf-8")) if os.path.exists(stock_map_path) else {}
    orig_len = len(stock_map)

    glossary_path = os.path.join(os.path.dirname(__file__), "..", "frontend", "glossary.json")
    glossary = json.load(open(glossary_path, encoding="utf-8")) if os.path.exists(glossary_path) else {"terms": {}}
    orig_terms = len(glossary.get("terms", {}))

    if args.from_dir:
        manifest = json.load(open(os.path.join(args.from_dir, "manifest.json"), encoding="utf-8"))
        all_docs = manifest[: args.limit] if args.limit > 0 else manifest
        for i, doc in enumerate(all_docs, 1):
            raw_md = clean_gdoc_md(open(os.path.join(args.from_dir, f"{doc['id']}.md"), encoding="utf-8").read())
            learn_stock_names(raw_md, stock_map)
            learn_glossary(raw_md, glossary)
            note_id, title, full_md = extract_meta(doc, raw_md)
            if args.dry_run:
                print(f"  ({i}/{len(all_docs)}) [DRY-RUN] {note_id} | {title}")
            else:
                res = post_note(args.wp_url, args.wp_user, args.wp_pass, full_md)
                print(f"  ({i}/{len(all_docs)}) [OK] {note_id} -> post_id={res.get('post_id')}")
        if len(stock_map) > orig_len:
            open(stock_map_path, "w", encoding="utf-8").write(json.dumps(stock_map, ensure_ascii=False, separators=(",", ":")))
            print(f"[stock_map] 新增 {len(stock_map) - orig_len} 檔名稱配對，已更新 {stock_map_path}")
        if len(glossary.get("terms", {})) > orig_terms:
            open(glossary_path, "w", encoding="utf-8").write(json.dumps(glossary, ensure_ascii=False, indent=2))
            print(f"[glossary] 新增 {len(glossary['terms']) - orig_terms} 筆專有名詞，已更新 {glossary_path}")
        return

    all_docs = []
    for note_type, folder_id in SOURCES:
        found = collect_docs(folder_id, note_type)
        print(f"[{note_type}] 找到 {len(found)} 篇筆記")
        all_docs.extend(found)

    if args.limit > 0:
        all_docs = all_docs[: args.limit]

    with tempfile.TemporaryDirectory() as tmpdir:
        for i, doc in enumerate(all_docs, 1):
            out_path = os.path.join(tmpdir, f"{doc['id']}.md")
            subprocess.check_call(["gdrive", "readonly", "export", doc["id"], out_path, "--format", "md"], stdout=subprocess.DEVNULL)
            raw_md = clean_gdoc_md(open(out_path, encoding="utf-8").read())
            note_id, title, full_md = extract_meta(doc, raw_md)
            if args.dry_run:
                print(f"  ({i}/{len(all_docs)}) [DRY-RUN] {note_id} | {title}")
            else:
                res = post_note(args.wp_url, args.wp_user, args.wp_pass, full_md)
                print(f"  ({i}/{len(all_docs)}) [OK] {note_id} -> post_id={res.get('post_id')}")


if __name__ == "__main__":
    main()
