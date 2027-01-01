#!/usr/bin/env python3
"""
Wordbank coverage auditor & thematic candidate picker for Deutsch B2 Bootcamp.

Usage:
  python3 scripts/wordbank-audit.py status
  python3 scripts/wordbank-audit.py missing A1 [--limit 60]
  python3 scripts/wordbank-audit.py search A2 <keyword> [--limit 50]
  python3 scripts/wordbank-audit.py duplicates
"""
import argparse
import glob
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WB_DIR = os.path.join(ROOT, "data", "wordbank")
DAYS_DIR = os.path.join(ROOT, "public", "german", "data")
JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"


def norm_key(word: str) -> str:
    w = (word or "").strip()
    w = re.sub(r"^(?:der/die|der / die|die/der|der|die|das)\s+", "", w)
    w = re.sub(r"^sich\s+", "", w)
    w = re.sub(r"\s*\([^)]*\)", "", w)
    w = w.split(",")[0].split("/")[0].strip()
    w = w.rstrip("!?.,;:")
    return w.lower()


def load_wordbank(level: str):
    path = os.path.join(WB_DIR, f"{level.lower()}.json")
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def load_day_vocab():
    """Load all vocab entries from public/german/data/day*.js."""
    files = sorted(glob.glob(os.path.join(DAYS_DIR, "day*.js")))
    if not files:
        return []

    if os.path.exists(JSC):
        js = "var window = { DEUTSCH_DAYS: {} };\n"
        for f in files:
            js += f"load({json.dumps(f)});\n"
        js += "print(JSON.stringify(window.DEUTSCH_DAYS));"
        out = subprocess.check_output([JSC, "-e", js], text=True)
        days_map = json.loads(out)
        items = []
        for d_str in sorted(days_map, key=lambda x: int(x)):
            pack = days_map[d_str]
            for v in pack.get("vocab", []):
                items.append({
                    "day": int(d_str),
                    "phase": pack.get("phase", ""),
                    "id": v.get("id", ""),
                    "word": v.get("word", ""),
                    "article": v.get("article", ""),
                    "meaning": v.get("meaning", ""),
                    "cat": v.get("cat", ""),
                    "type": v.get("type", ""),
                    "key": norm_key(v.get("word", "")),
                })
        return items

    # Fallback pure-Python regex extractor if jsc is not present (e.g., Linux/Windows)
    items = []
    for f in files:
        m_day = re.search(r"day0*(\d+)\.js$", f)
        day_num = int(m_day.group(1)) if m_day else 0
        txt = open(f, encoding="utf-8").read()
        v_idx = txt.find('"vocab"')
        if v_idx == -1:
            v_idx = txt.find("vocab:")
        g_idx = txt.find('"grammar"')
        if g_idx == -1:
            g_idx = txt.find("grammar:")
        block = txt[v_idx:g_idx] if v_idx != -1 and g_idx != -1 else txt
        for m in re.finditer(r'"?id"?\s*:\s*"([^"]+)".*?"?word"?\s*:\s*"([^"]+)"', block, re.S):
            items.append({
                "day": day_num,
                "phase": "",
                "id": m.group(1),
                "word": m.group(2),
                "key": norm_key(m.group(2)),
            })
    return items


def build_assigned_index(day_items):
    by_key = {}
    by_key_pos = {}
    dups = []
    for it in day_items:
        k = it["key"]
        pos_bucket = "noun" if it.get("type") == "noun" else "other"
        pk = (k, pos_bucket)
        if pk in by_key_pos:
            dups.append((k, by_key_pos[pk], it))
        else:
            by_key_pos[pk] = it
        if k not in by_key:
            by_key[k] = it
    return by_key, dups


def cmd_status(args):
    day_items = load_day_vocab()
    assigned, dups = build_assigned_index(day_items)
    print(f"Loaded {len(day_items)} vocab entries across day*.js ({len(assigned)} unique keys, {len(dups)} duplicates)\n")
    print(f"{'Level':<6} {'DB Total':>9} {'Covered':>9} {'Missing':>9} {'Coverage':>9}")
    print("-" * 46)
    grand_db = 0
    grand_cov = 0
    for lv in ["A1", "A2", "B1", "B2"]:
        wb = load_wordbank(lv)
        cov = sum(1 for e in wb if e["key"] in assigned)
        miss = len(wb) - cov
        pct = (cov / len(wb) * 100) if wb else 0.0
        grand_db += len(wb)
        grand_cov += cov
        print(f"{lv:<6} {len(wb):>9} {cov:>9} {miss:>9} {pct:>8.1f}%")
    print("-" * 46)
    pct_all = (grand_cov / grand_db * 100) if grand_db else 0.0
    print(f"{'TOTAL':<6} {grand_db:>9} {grand_cov:>9} {grand_db - grand_cov:>9} {pct_all:>8.1f}%")


def format_wb_entry(e):
    head = f"{e['article']} {e['word']}".strip()
    if e.get("plural"):
        head += f" ({e['plural']})"
    extra = e.get("en") or (e["examples"][0]["en"] if e.get("examples") else "")
    topic = f" [{e['topic']}]" if e.get("topic") else ""
    return f"  {e['wbId']} | {head:<30} | {e['pos']:<6}{topic} | {extra[:70]}"


def cmd_missing(args):
    lv = args.level.upper()
    wb = load_wordbank(lv)
    assigned, _ = build_assigned_index(load_day_vocab())
    missing = [e for e in wb if e["key"] not in assigned]
    if args.pos:
        missing = [e for e in missing if e["pos"] == args.pos]
    print(f"[{lv}] Unassigned official entries: {len(missing)} / {len(wb)}")
    for e in missing[: args.limit]:
        print(format_wb_entry(e))
    if len(missing) > args.limit:
        print(f"  ... ({len(missing) - args.limit} more; pass --limit to see more)")


def cmd_search(args):
    lv = args.level.upper()
    kw = args.keyword.lower()
    wb = load_wordbank(lv)
    assigned, _ = build_assigned_index(load_day_vocab())
    hits = []
    for e in wb:
        if not args.include_assigned and e["key"] in assigned:
            continue
        blob = " ".join([
            e.get("word", ""),
            e.get("en", ""),
            e.get("topic", ""),
            " ".join(ex.get("de", "") + " " + ex.get("en", "") for ex in e.get("examples", [])),
        ]).lower()
        if kw in blob:
            hits.append(e)
    print(f"[{lv}] Matches for '{args.keyword}': {len(hits)}")
    for e in hits[: args.limit]:
        tag = f" [Day {assigned[e['key']]['day']}]" if e["key"] in assigned else ""
        print(format_wb_entry(e) + tag)


def cmd_duplicates(args):
    _, dups = build_assigned_index(load_day_vocab())
    if not dups:
        print("No duplicate lemma keys across day*.js!")
        return
    print(f"Found {len(dups)} duplicate lemma keys:")
    for k, a, b in dups:
        print(f"  {k}: Day {a['day']} ({a['id']}: {a['word']}) vs Day {b['day']} ({b['id']}: {b['word']})")


def main():
    p = argparse.ArgumentParser(description="Official CEFR wordbank audit & picker")
    sub = p.add_subparsers(dest="cmd", required=True)

    sub.add_parser("status", help="Show A1-B2 coverage summary")
    sub.add_parser("duplicates", help="Check duplicate lemma keys across day*.js")

    pm = sub.add_parser("missing", help="List unassigned official entries for a level")
    pm.add_argument("level", choices=["A1", "A2", "B1", "B2", "a1", "a2", "b1", "b2"])
    pm.add_argument("--pos", help="Filter by POS (noun/verb/other/phrase)")
    pm.add_argument("--limit", type=int, default=60)

    ps = sub.add_parser("search", help="Search unassigned entries by keyword/topic")
    ps.add_argument("level", choices=["A1", "A2", "B1", "B2", "a1", "a2", "b1", "b2"])
    ps.add_argument("keyword")
    ps.add_argument("--include-assigned", action="store_true")
    ps.add_argument("--limit", type=int, default=50)

    args = p.parse_args()
    {"status": cmd_status, "missing": cmd_missing, "search": cmd_search, "duplicates": cmd_duplicates}[args.cmd](args)


if __name__ == "__main__":
    main()
