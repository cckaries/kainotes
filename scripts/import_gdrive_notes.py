#!/usr/bin/env python3
"""
Import KaiNotes Google Docs (ONLY from Notes folders + Financial Weekly)
into WordPress via POST /wp-json/kainotes/v1/notes.

Usage:
  export WP_APP_PASS="<your_wp_app_password>"
  python3 scripts/import_gdrive_notes.py --from-dir /tmp/kainotes_gooaye_monthly --dry-run
  python3 scripts/import_gdrive_notes.py --from-dir /tmp/kainotes_gooaye_monthly
"""
import argparse
import base64
import json
import os
import re
import subprocess
import tempfile
import urllib.request

SOURCES = [
    ("podcast-notes", "1t19PZB6xIYm9ZFVcu9LIOJXsuXXDPrqC"),     # KaiNotes/🎧 Podcast/Notes
    ("social-digest", "1H9D5vScQHH0DhuYNe27JLS4GEcB4hJKz"),     # KaiNotes/📰 Social/Notes
    ("financial-weekly", "1H-1QpBMikSPj0QBv0m_ZDNqwH5h2_mNV"),  # KaiNotes/🔬 Financial Weekly
]

DOC_MIME = "application/vnd.google-apps.document"
FOLDER_MIME = "application/vnd.google-apps.folder"

NON_STOCK_TERMS = {
    "ABF", "AI", "API", "AR", "ARR", "ASIC", "ASP", "AVAX", "B2B", "B2C", "BBU", "BIS", "BM", "BMC", "BOJ", "CAGR",
    "CAPEX", "CBOE", "CCL", "CEO", "CEX", "CFO", "CN", "COGS", "COO", "CPI", "CPO", "CPU", "CRS", "CSP",
    "CXL", "DD", "DE", "DEX", "DOJ", "DRAM", "DUV", "DYOR", "ECB", "EMS", "EOL", "EPS", "ETF",
    "EU", "EUV", "EV", "FAB", "FAU", "FCN", "FED", "FIRE", "FOMC", "FOPLP", "FR", "FTC", "GDDR",
    "GDP", "GPM", "GPU", "HBM", "HK", "HVDC", "IGBT", "IL", "IN", "IPC", "IPO", "JP", "JPY", "KR",
    "KYC", "LLM", "LPDDR", "LTA", "LTPO", "MCL", "MEMS", "MLCC", "MOM", "MOQ", "MOSFET", "MR",
    "NAND", "NASDAQ", "NBM", "NDR", "NL", "NRE", "NTD", "NVBA", "NVL", "NVLINK", "NYSE", "OCS", "ODM", "OEM", "OPEX",
    "OPM", "OSAT", "PAM4", "PB", "PBOC", "PCB", "PCE", "PCIE", "PE", "PEG", "PMIC", "PMI", "PPI", "PQC",
    "QOQ", "RDMA", "RLDC", "RMA", "RMB", "ROA", "ROE", "ROI", "ROIC", "RWA", "SAAS", "SCAP", "SDK", "SEP",
    "SERDES", "SG", "SKU", "SOC", "SOP", "SSR", "TCO", "TDP", "TDR", "TGV", "TLDR", "TPU", "TT",
    "TW", "TWD", "UALINK", "UK", "US", "USDC", "USD", "USDT", "VC", "VIX", "VN", "VR", "VRM", "WFE",
    "WOW", "YOY",
}

def canonical_ticker(raw: str) -> str:
    s = re.sub(r"\s+", " ", raw.strip()).upper()
    s = re.sub(r"^(\d{4,6})(?:\.(?:TT|TW|TWO)|\s+TT)$", r"\1", s)
    s = re.sub(r"^([A-Z]{1,6})(?:\.US|\s+US)$", r"\1", s)
    return s

KNOWN_GLOBAL_STOCKS = {
    "AAPL", "ABNB", "ADBE", "AMD", "AMAT", "AMZN", "ANET", "APP", "ARM", "ASML", "ASTS",
    "AVGO", "AXP", "BABA", "BAC", "BE", "BIDU", "BKNG", "BLK", "BRK.B", "BYD", "CAT", "CEG",
    "COHR", "COIN", "COST", "CRM", "CRWD", "CVX", "DDOG", "DE", "DELL", "DIS", "GE", "GOOG",
    "GOOGL", "GRAB", "GS", "HPE", "INTC", "IONQ", "IREN", "JD", "JPM", "KLAC", "KO", "LLY",
    "LMT", "LRCX", "MA", "MEIKO", "MELI", "META", "MRVL", "MS", "MSFT", "MSTR", "MU", "NEE",
    "NET", "NFLX", "NU", "NVDA", "NVO", "OKLO", "ON", "ORCL", "PANW", "PDD", "PLTR", "PYPL",
    "QCOM", "RKLB", "ROKU", "RTX", "SE", "SHOP", "SMCI", "SMR", "SNDK", "SNOW", "SONY", "SOUN",
    "SPOT", "SQ", "STX", "TEAM", "TM", "TSLA", "TSM", "TTD", "UBER", "UNH", "V", "VST", "WDC",
    "WMT", "XOM",
}

SPECIAL_SECTIONS = [
    (r"(?:🤖\s*TL;DR|⭐️?\s*摘要)", "摘要", "summary"),
    (r"(?:📊\s*)?關鍵數據", "關鍵數據", "key-data"),
    (r"(?:💡\s*)?投資策略", "投資策略", "strategy"),
    (r"(?:🗣️?\s*主持人觀點與生活分享|(?:🎧|🍎|💡)?\s*生活(?:觀點|分享))", "生活分享", "life"),
    (r"(?:[😄😆😂🤣]\s*)?(?:笑話分享|笑話|段子)", "笑話", "joke"),
    (r"(?:[🔗📚]\s*)?(?:資料來源|追蹤名單|追蹤清單)", "資料來源", "sources"),
    (r"(?:📚\s*)?書籍分享", "書籍分享", "books"),
    (r"(?:📋\s*)?複習與思考", "複習與思考", "review"),
]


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
        indent = len(ln) - len(ln.lstrip(" "))
        s = ln.strip()
        if (
            s in ("Gooaye Notes", "-")
            or re.match(r"^(Episode No\.|Creator:|Date:|# 📝|# 📰|# \*\*|\*\*EP\d+|\*\*🎧\s*\[?EP\d+|##### |🎙️\s|✍️\s*KaiNotes)", s)
            or re.match(r"^🤖[：:]", s)
        ):
            continue
        s = re.sub(r"^(#{2,4})\s+\*\*(.+?)\*\*\s*$", r"\1 \2", s)
        if re.search(r"🤖[：:]\s*「內容僅供參考[，,！!]*」", s):
            continue
        s = re.sub(r"^⏺\s*", "## ", s)

        matched_special = False
        for pat, zh_sec, sec_id in SPECIAL_SECTIONS:
            if re.match(rf"^(?:#{{2,4}}\s*|\*\*)?{pat}(?:\*\*)?\s*$", s):
                s = f"## {zh_sec} {{#{sec_id}}}"
                matched_special = True
                break

        if not matched_special:
            if re.match(r"^(?:#{2,4}\s*)?(?:📈)\s*(?:看多|利多共識|利多)\s*$", s):
                s = "### 利多"
            elif re.match(r"^(?:#{2,4}\s*)?(?:📉)\s*(?:看空|利空共識|利空)\s*$", s):
                s = "### 利空"
            elif re.match(r"^(?:#{2,4}\s*)?(?:🤔|⚖️?)\s*(?:中立資訊|中立)\s*$", s):
                s = "### 中立"
            elif re.match(r"^(?:#{2,4}\s*)?(?:🤔|⚖️?)\s*(?:意見分歧|分歧)\s*$", s):
                s = "### 分歧"
            elif re.match(r"^(?:#{2,4}\s*)?(?:🤖)\s*(?:AI\s*小結|小結)\s*$", s):
                s = "### 小結"
            elif re.match(r"^####\s*(?:💡|🤖)\s*(.+)$", s):
                s = re.sub(r"^####\s*(?:💡|🤖)\s*(.+)$", r"### \1", s)
            elif re.match(r"^[-*•]\s*(?:[📈📉⚖️💡🤖🤔]\s*)?(?:\*\*)?(利多|利利多|利空|利利空|中立|分歧|建議|小結)(?:\*\*)?\s*[：:]\s*(.+)$", s):
                vm = re.match(r"^[-*•]\s*(?:[📈📉⚖️💡🤖🤔]\s*)?(?:\*\*)?(利多|利利多|利空|利利空|中立|分歧|建議|小結)(?:\*\*)?\s*[：:]\s*(.+)$", s)
                vk = {"利利多": "利多", "利利空": "利空"}.get(vm.group(1), vm.group(1))
                s = f"### {vk}\n\n- {vm.group(2).strip()}"
            elif re.match(r"^\|\s*(?:指標名稱|數據指標)\s*\|", s):
                s = re.sub(r"^\|\s*(?:指標名稱|數據指標)\s*\|", "| 名稱 |", s)

        if re.match(r"^\*\s+", s):
            prefix = "  " if indent >= 2 else ""
            s = prefix + "- " + s[2:].lstrip()
        elif re.match(r"^-\s+", s) and indent >= 2:
            s = "  " + s

        out.append(s)
def normalize_joke_section(text: str) -> str:
    """Normalize AI-generated joke section variants into prototype card structure."""
    m = re.search(r"(^## 笑話 \{#joke\}\s*\n)([\s\S]*?)(?=^## |\Z)", text, flags=re.M)
    if not m:
        return text
    header, sec = m.group(1), m.group(2)
    lines = sec.splitlines()
    out: list[str] = []
    i = 0
    while i < len(lines):
        cur = lines[i]
        stripped = cur.strip()
        # Case A: label-only bullet like "- **本文：**" or "- 本文：" followed by "- <text>"
        lbl_m = re.match(r"^[-*]\s+(?:\*\*)?(本文|傳達概念|延伸|寓意)\s*[：:]\s*(?:\*\*)?$", stripped)
        if lbl_m and i + 1 < len(lines):
            nxt = lines[i + 1].strip()
            nxt_m = re.match(r"^[-*]\s+(.+)$", nxt)
            if nxt_m:
                label = lbl_m.group(1)
                prefix = "  - " if label != "本文" else "- "
                out.append(f"{prefix}{label}：{nxt_m.group(1)}")
                i += 2
                continue
        # Case B: "- 笑話一：..." followed by indented "  - 本文：..." / "  - 傳達概念：..."
        title_m = re.match(r"^[-*]\s+(?:\*\*)?(?:笑話|段子)[一二三四五六七八九十\d]*[：:]\s*(.+?)(?:\*\*)?$", stripped)
        if title_m and i + 1 < len(lines) and re.match(r"^\s{2,}[-*]\s+", lines[i + 1]):
            out.append(f"### {title_m.group(1)}")
            i += 1
            while i < len(lines) and re.match(r"^\s{2,}[-*]\s+", lines[i]):
                sub = lines[i].strip()
                if re.match(r"^[-*]\s+(?:\*\*)?本文\s*[：:]", sub):
                    out.append(sub)
                else:
                    out.append(f"  {sub}")
                i += 1
            continue
        out.append(cur)
        i += 1
    return text[:m.start()] + header + "\n".join(out) + "\n" + text[m.end():]


    return normalize_joke_section(process_social_sources("\n".join(out).strip() + "\n"))


def process_social_sources(md):
    sec_m = re.search(r"(^## 資料來源 \{#sources\}\n)(.*?)(?=\n## |\Z)", md, re.M | re.S)
    if not sec_m:
        return md
    sec_head, sec_body = sec_m.group(1), sec_m.group(2)
    link_re = re.compile(r"\[([^\]]+?)\s+(\d{4}/\d{2}/\d{2}\s+\d{2}:\d{2})\]\((https?://[^\s)]+)\)")
    entries = link_re.findall(sec_body)
    if not entries:
        return md

    cite_map = {}
    grouped = {}
    for author, full_dt, url in entries:
        author = author.strip()
        short_dt = full_dt[5:]  # MM/DD HH:MM
        author_base = re.sub(r"\s*\([^)]+\)\s*$", "", author).strip()
        cite_map[(author_base, short_dt)] = url
        cite_map[(author, short_dt)] = url
        grouped.setdefault(author, []).append((full_dt, url))

    body_before = md[:sec_m.start()]
    body_after = md[sec_m.end():]
    for (auth, sdt), url in sorted(cite_map.items(), key=lambda kv: -len(kv[0][0])):
        pat = re.compile(rf"(?<!\[){re.escape(auth)}\s+{re.escape(sdt)}(?!\])")
        body_before = pat.sub(f"[{auth} {sdt}]({url})", body_before)

    new_lines = [f"- {auth}: " + ", ".join(f"[{dt}]({u})" for dt, u in sorted(items, key=lambda x: x[0])) for auth, items in grouped.items()]
    return body_before + sec_head + "\n".join(new_lines) + "\n" + body_after


def learn_stock_names(md, stock_map, glossary=None):
    """Disabled: stock whitelist is maintained strictly from official CSVs and n8n/admin updates."""
    return


def learn_glossary(md, glossary):
    terms = glossary.setdefault("terms", {})
    for m in re.finditer(r"([\u4e00-\u9fffA-Za-z0-9&./\- ]{2,28}?)\s*\(([A-Za-z0-9\u4e00-\u9fff&./\- ]{2,36})\)", md):
        left = re.sub(r"^[*•\-\s:：]+", "", m.group(1)).strip()
        right = m.group(2).strip()
        if not left or not right or right in KNOWN_GLOBAL_STOCKS or re.fullmatch(r"\d{4,5}", right):
            continue
        if any(bad in left for bad in ("http", "例如", "如", "以及", "或", "與", "、", "，", "。")):
            continue
        if left not in terms:
            terms[left] = {"alias": right}
    for m in re.finditer(r"^\s*-\s*\*\*([^*：\n]{2,36})\*\*\s*[：:]\s*([^\n]{8,140})", md, re.M):
        head, desc = m.group(1).strip(), m.group(2).strip()
        if head in terms and "desc" not in terms[head]:
            terms[head]["desc"] = desc


GENERIC_CORP_WORDS = {
    "corp", "corporation", "inc", "incorporated", "ltd", "limited", "llc", "plc", "co",
    "company", "group", "holdings", "holding", "technologies", "technology", "tech",
    "international", "global", "capital", "partners", "solutions", "systems", "services",
    "financial", "bank", "energy", "health", "bio", "pharma", "therapeutics",
    "公司", "集團", "控股", "股份", "有限", "科技", "國際", "資本", "金融", "工業",
}


def _matches_company_context(left_ctx: str, sym: str, stock_map: dict) -> bool:
    """Return True if text immediately before (TICKER) contains a distinctive token of its company name."""
    name = str(stock_map.get(sym, "")).strip()
    if not name:
        return False
    ctx_l = left_ctx.lower()
    for zh_tok in re.findall(r"[\u4e00-\u9fff]{2,}", name):
        clean_zh = re.sub(r"(?:股份有限公司|有限公司|集團|控股|股份|公司)$", "", zh_tok)
        if len(clean_zh) >= 2 and clean_zh not in GENERIC_CORP_WORDS and clean_zh in left_ctx:
            return True
    for en_tok in re.findall(r"[A-Za-z]{3,}", name):
        tok_l = en_tok.lower()
        if tok_l not in GENERIC_CORP_WORDS and tok_l != sym.lower() and re.search(rf"\b{re.escape(tok_l)}\b", ctx_l):
            return True
    return False


def extract_tickers(md, stock_map, glossary=None):
    found = []
    gloss = glossary or {}
    gloss_keys = {str(k).upper() for k in gloss.keys()}
    for v in gloss.values():
        if isinstance(v, dict) and v.get("en"):
            gloss_keys.add(str(v["en"]).upper())
    # Strip year mentions like "2022年" so "2022" is never mistaken for TW stock 2022
    md_no_years = re.sub(r"(?<!\d)(?:19|20)\d{2}\s*年", "", md)
    # 1. 4-digit TW codes (including 2383.TT / 2383 TT / 2383.TW)
    for raw_code in re.findall(r"[（(](\d{4}(?:[.\s](?:TT|TW|TWO))?)[）)]", md_no_years):
        code = canonical_ticker(raw_code)
        if code in stock_map and code not in found:
            found.append(code)
    # 2. Exchange-suffixed global tickers e.g. 000660.KS, 6758.T (exclude .TT/.TW/.TWO)
    for sym in re.findall(r"\b(\d{4,6}\.(?!TT\b|TW\b|TWO\b)[A-Z]{1,2})\b", md):
        if sym in stock_map and sym not in found:
            found.append(sym)
    # 3. Parenthesized US/global tickers: require explicit suffix, top-cap >=3-char whitelist,
    #    or distinctive company-name match immediately before "(" (no per-word exceptions).
    _GEN_NOUN_RE = re.compile(r"(?:公司債|可轉債|債券|指數|晶片|伺服器|模型|協議|協定|技術|密碼|中心|機制|系統|架構|平台|軟體|硬體|服務|工具|方案|標準|規範|指標|比率|週期|效應|風險|債)\s*$")
    for m in re.finditer(r"[（(](?:[^()（）]{1,40}?,\s*)?\$?([A-Z]{1,5}(?:\.[A-Z])?(?:[.\s]US|\.[A-Z])?)[）)]", md):
        raw_sym = m.group(1)
        has_suffix = bool(re.search(r"(?:[.\s]US|\.[A-Z])$", raw_sym, re.I))
        sym = canonical_ticker(raw_sym)
        if sym in NON_STOCK_TERMS or sym in gloss_keys or sym not in stock_map:
            continue
        left_ctx = md[max(0, m.start() - 40):m.start()]
        if not has_suffix and _GEN_NOUN_RE.search(left_ctx):
            continue
        is_valid = (
            (has_suffix and (sym in KNOWN_GLOBAL_STOCKS or sym in stock_map))
            or (len(sym) >= 3 and sym in KNOWN_GLOBAL_STOCKS)
            or _matches_company_context(left_ctx, sym, stock_map)
        )
        if is_valid and sym not in found:
            found.append(sym)
    # 3b. Standalone $-prefixed tickers e.g. $NVDA, $ANT
    for m in re.finditer(r"(?<![A-Za-z0-9])\$([A-Z]{1,5}(?:\.[A-Z])?(?:[.\s]US|\.[A-Z])?)\b", md):
        sym = canonical_ticker(m.group(1))
        if sym in NON_STOCK_TERMS or sym in gloss_keys or sym not in stock_map:
            continue
        if sym not in found:
            found.append(sym)
    # 4. Hidden alias-to-ticker mapping (e.g. Facebook -> META, Google -> GOOGL)
    ALIAS_TO_TICKER = {
        "Google": "GOOGL", "Facebook": "META", "FB": "META",
        "名幸電子": "MEIKO", "Meiko": "MEIKO", "SK Hynix": "000660.KS", "海力士": "000660.KS",
    }
    for alias, tk in ALIAS_TO_TICKER.items():
        if tk not in found and re.search(rf"(?<![A-Za-z0-9]){re.escape(alias)}(?![A-Za-z0-9])", md, re.I):
            found.append(tk)
    return found[:15]


def extract_meta(doc, raw_md, clean_md, stock_map):
    raw = raw_md.replace("\\-", "-").replace("\\|", "|")
    name = doc["name"]
    note_type = doc["note_type"]

    # Date: prefer YYYY/MM/DD HH:MM or YYYY/MM/DD in top lines/name
    m_dt = re.search(r"(\d{4})/(\d{2})/(\d{2})(?:\s+(\d{2}):(\d{2}))?", raw[:700] + " " + name)
    if m_dt:
        y, mo, d, hh, mm = m_dt.group(1), m_dt.group(2), m_dt.group(3), m_dt.group(4) or "12", m_dt.group(5) or "00"
        published_at = f"{y}-{mo}-{d}T{hh}:{mm}:00+08:00"
        ymd = f"{y}{mo}{d}"
    else:
        published_at = doc.get("modifiedTime", "2026-01-01T00:00:00Z")
        ymd = published_at[:10].replace("-", "")

    # Host (podcast-notes only)
    host = ""
    if note_type == "podcast-notes":
        m_host = re.search(r"^(?:Creator:\s*|(?:#####\s*)?(?:🎙️\s*)?)([^\n\d/|#]+?)(?:\s+\d{4}/|\s*$)", raw[:600], re.M)
        if m_host:
            cand = m_host.group(1).strip()
            if cand and cand not in ("Gooaye Notes", "Episode No.") and len(cand) <= 16:
                host = cand

    # Series, Episode, Title, source_url
    series = ""
    episode = ""
    source_url = ""
    if note_type == "podcast-notes":
        m_ep = re.search(r"(?:Ep\.?|Episode No\.?)\s*(\d+)", name + " " + raw[:400], re.I)
        if m_ep:
            episode = f"EP{m_ep.group(1)}"
        series = name.split(" Notes")[0].strip() if " Notes" in name else "Podcast"
        m_link_title = re.search(r"\[([^\[\]\n]{4,160})\]\((https?://[^)\s]+)\)", raw[:1200])
        m_plain_title = re.search(r"^[*#\s]*((?:EP|Ep\.?)\s*\d+\s*[|｜][^\n*]{3,160})", raw[:1200], re.M)
        m_bold_title = re.search(r"^\*\*([^\n*]{6,200})\*\*\s*$", raw[:1200], re.M)
        if m_link_title:
            title = m_link_title.group(1).replace("\\!", "!").replace("\\&", "&").strip()
            source_url = m_link_title.group(2).strip()
        elif m_plain_title:
            title = m_plain_title.group(1).replace("\\!", "!").replace("\\&", "&").strip()
        elif m_bold_title:
            title = m_bold_title.group(1).replace("\\!", "!").replace("\\&", "&").strip()
        elif episode:
            title = episode
        else:
            title = name
        slug = re.sub(r"[^a-z0-9]+", "-", f"{series}-{episode or ymd}".lower()).strip("-")
        note_id = f"pod-{slug}-{ymd}"
    elif note_type == "social-digest":
        series = "社群財經焦點"
        m_cov = re.search(r"(\d{4}/\d{2}/\d{2}(?:\s+\d{2}:\d{2})?)\s*[–-]\s*(\d{4}/\d{2}/\d{2}(?:\s+\d{2}:\d{2})?)", raw[:600])
        if m_cov:
            title = f"{m_cov.group(1)} – {m_cov.group(2)}"
            m_end = re.match(r"(\d{4})/(\d{2})/(\d{2})(?:\s+(\d{2}):(\d{2}))?", m_cov.group(2))
            if m_end:
                published_at = f"{m_end.group(1)}-{m_end.group(2)}-{m_end.group(3)}T{m_end.group(4) or '12'}:{m_end.group(5) or '00'}:00+08:00"
                ymd = f"{m_end.group(1)}{m_end.group(2)}{m_end.group(3)}"
        else:
            title = re.sub(r"^社群財經焦點\s*\((.+)\)$", r"\1", name).strip()
        note_id = f"soc-{ymd}-{doc['id'][:6].lower()}"
    else:
        from datetime import datetime, timedelta
        series = "財經週報"
        m_wa = re.search(r"(\d{4}/\d{2}/\d{2})\s*[–-]\s*(\d{4}/\d{2}/\d{2})", name + " " + raw[:600])
        if m_wa:
            title = f"{m_wa.group(1)} – {m_wa.group(2)}"
            m_pub = re.search(r"(?:🤖|✍️\s*KaiNotes)\s*(\d{4})/(\d{2})/(\d{2})(?:\s+(\d{2}):(\d{2}))?", raw[:700])
            if m_pub:
                if m_pub.group(4):
                    published_at = f"{m_pub.group(1)}-{m_pub.group(2)}-{m_pub.group(3)}T{m_pub.group(4)}:{m_pub.group(5)}:00+08:00"
                else:
                    published_at = f"{m_pub.group(1)}-{m_pub.group(2)}-{m_pub.group(3)}"
                ymd = f"{m_pub.group(1)}{m_pub.group(2)}{m_pub.group(3)}"
            else:
                end_dt = datetime.strptime(m_wa.group(2), "%Y/%m/%d") + timedelta(days=1)
                published_at = end_dt.strftime('%Y-%m-%d')
                ymd = end_dt.strftime("%Y%m%d")
        else:
            title = re.sub(r"^財經週報\s*\((.+)\)$", r"\1", name).strip()
        note_id = f"wk-{ymd}-{doc['id'][:6].lower()}"

    tickers = extract_tickers(clean_md, stock_map, glossary)

    if clean_md.startswith("---\n"):
        parts = clean_md.split("---\n", 2)
        if len(parts) == 3:
            clean_md = parts[2].lstrip()

    topic = doc.get("topic") or ("FINANCE" if note_type in ("social-digest", "weekly-report") else "")
    fm_lines = [
        "---",
        f"id: {note_id}",
        f"title: {json.dumps(title, ensure_ascii=False)}",
        f"type: {note_type}",
        *( [f"topic: {topic}"] if topic else [] ),
        f"series: {json.dumps(series, ensure_ascii=False)}",
        *( [f"host: {json.dumps(host, ensure_ascii=False)}"] if host else [] ),
        *( [f"episode: {episode}"] if episode else [] ),
        *( [f"source_url: {json.dumps(source_url, ensure_ascii=False)}"] if source_url else [] ),
        f"published_at: {published_at}",
        f"tickers: [{', '.join(json.dumps(t) for t in tickers)}]",
        "---",
        "",
    ]
    return note_id, title, "\n".join(fm_lines) + clean_md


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
    ap.add_argument("--single-file", default="", help="Convert and import a single .md file without manifest.json")
    ap.add_argument("--note-type", default="podcast-notes", help="Note type for --single-file")
    ap.add_argument("--topic", default="", help="Topic code (e.g. FINANCE, TECHNOLOGY) for --single-file")
    ap.add_argument("--doc-name", default="", help="Original document title for --single-file")
    args = ap.parse_args()

    if not args.dry_run and not args.wp_pass:
        raise SystemExit("請設定 WP_APP_PASS 環境變數或傳入 --wp-pass")

    stock_map_path = os.path.join(os.path.dirname(__file__), "..", "frontend", "tw-stocks.json")
    stock_map = json.load(open(stock_map_path, encoding="utf-8")) if os.path.exists(stock_map_path) else {}
    us_map_path = os.path.join(os.path.dirname(__file__), "..", "frontend", "us-stocks.json")
    if os.path.exists(us_map_path):
        us_data = json.load(open(us_map_path, encoding="utf-8"))
        for k, v in (us_data.get("en") or {}).items():
            KNOWN_GLOBAL_STOCKS.add(k)
            stock_map.setdefault(k, v)
        for k, v in (us_data.get("zh") or {}).items():
            KNOWN_GLOBAL_STOCKS.add(k)
            cur = stock_map.get(k, "")
            if cur and not re.search(r"[\u4e00-\u9fff]", cur):
                stock_map[k] = f"{v} {cur}".strip()
            elif not cur:
                stock_map[k] = v
    orig_len = len(stock_map)

    glossary_path = os.path.join(os.path.dirname(__file__), "..", "frontend", "glossary.json")
    glossary = json.load(open(glossary_path, encoding="utf-8")) if os.path.exists(glossary_path) else {"terms": {}}
    orig_terms = len(glossary.get("terms", {}))

    if args.single_file:
        with open(args.single_file, encoding="utf-8") as fh:
            raw_md = fh.read()
        base = os.path.splitext(os.path.basename(args.single_file))[0]
        all_docs = [{"id": base, "name": args.doc_name or base, "note_type": args.note_type, "topic": args.topic, "modifiedTime": ""}]
        clean_md = clean_gdoc_md(raw_md)
        learn_stock_names(clean_md, stock_map, glossary)
        learn_glossary(clean_md, glossary)
        full_md = extract_meta(all_docs[0], raw_md, clean_md, stock_map)[2]
        if not args.dry_run:
            post_note(args.wp_url, args.wp_user, wp_pass, full_md)
        else:
            print(full_md[:400])
        return
    elif args.from_dir:
        manifest = json.load(open(os.path.join(args.from_dir, "manifest.json"), encoding="utf-8"))
        all_docs = manifest[: args.limit] if args.limit > 0 else manifest
        for i, doc in enumerate(all_docs, 1):
            raw_md = open(os.path.join(args.from_dir, f"{doc['id']}.md"), encoding="utf-8").read()
            clean_md = clean_gdoc_md(raw_md)
            learn_stock_names(clean_md, stock_map, glossary)
            learn_glossary(clean_md, glossary)
            note_id, title, full_md = extract_meta(doc, raw_md, clean_md, stock_map)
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
            raw_md = open(out_path, encoding="utf-8").read()
            clean_md = clean_gdoc_md(raw_md)
            learn_stock_names(clean_md, stock_map, glossary)
            learn_glossary(clean_md, glossary)
            note_id, title, full_md = extract_meta(doc, raw_md, clean_md, stock_map)
            if args.dry_run:
                print(f"  ({i}/{len(all_docs)}) [DRY-RUN] {note_id} | {title}")
            else:
                res = post_note(args.wp_url, args.wp_user, args.wp_pass, full_md)
                print(f"  ({i}/{len(all_docs)}) [OK] {note_id} -> post_id={res.get('post_id')}")


if __name__ == "__main__":
    main()
