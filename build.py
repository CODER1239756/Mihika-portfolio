#!/usr/bin/env python3
"""
build.py — Mihika Garani Portfolio Builder
Validates all pages, checks photo slots, outputs a manifest.
Run: python3 build.py
"""

import os, re, json
from pathlib import Path
from datetime import datetime

ROOT  = Path(__file__).parent
PAGES = [
    ROOT / "index.html",
    ROOT / "pages" / "about.html",
    ROOT / "pages" / "reading.html",
    ROOT / "pages" / "cooking.html",
    ROOT / "pages" / "shankar.html",
    ROOT / "pages" / "connect.html",
]
ASSETS = [
    ROOT / "css"  / "style.css",
    ROOT / "css"  / "animations.css",
    ROOT / "js"   / "main.js",
]
TITLE_MAP = {
    "index.html":   "Home",
    "about.html":   "About",
    "reading.html": "Reading",
    "cooking.html": "Cooking",
    "shankar.html": "💌 Shankar",
    "connect.html": "Connect",
}

def check_file(p):
    ok   = p.exists()
    size = round(p.stat().st_size / 1024, 1) if ok else 0
    return {"path": str(p.relative_to(ROOT)), "exists": ok, "size_kb": size,
            "status": "✅ OK" if ok else "❌ MISSING"}

def count_placeholders(html):
    return len(re.findall(r'photo-placeholder', html))

def count_images(html):
    return len(re.findall(r'<img ', html))

def build():
    sep = "═" * 58
    print(sep)
    print("  🌸  Mihika Garani Portfolio — Build Report")
    print(sep)
    print(f"  Built:  {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"  Theme:  Black & Gold ✦ Coloured Tags")
    print()

    manifest = {
        "site": "Mihika Garani Portfolio",
        "nickname": "Ms. Munchkin",
        "birthday": "January 10",
        "theme": "Black & Gold",
        "built": datetime.now().isoformat(),
        "pages": [], "assets": [], "summary": {}
    }

    # ── Pages ──
    print("  📄 Pages")
    print("  " + "─" * 54)
    all_ok = True
    total_placeholders = 0
    for page in PAGES:
        info  = check_file(page)
        label = TITLE_MAP.get(page.name, page.name)
        if info["exists"]:
            html = page.read_text(encoding="utf-8")
            title = (re.search(r'<title>(.*?)</title>', html) or type('', (), {'group': lambda s,i: 'N/A'})()).group(1)
            ph    = count_placeholders(html)
            imgs  = count_images(html)
            total_placeholders += ph
            ph_str = f"  [{ph} photo slots]" if ph else "  [no placeholders]"
            print(f"  {info['status']}  {label:<16} {info['size_kb']:>5} KB{ph_str}")
            manifest["pages"].append({"file": info["path"], "title": title,
                                       "size_kb": info["size_kb"], "photo_slots": ph, "has_photos": imgs > 0})
        else:
            print(f"  {info['status']}  {label}")
            all_ok = False
    print()

    # ── Assets ──
    print("  🗂  Assets")
    print("  " + "─" * 54)
    for asset in ASSETS:
        info = check_file(asset)
        print(f"  {info['status']}  {info['path']:<42} {info['size_kb']:>5} KB")
        manifest["assets"].append(info)
    print()

    # ── Images folder ──
    img_dir = ROOT / "images"
    images  = list(img_dir.glob("*")) if img_dir.exists() else []
    print("  🖼  Images folder")
    print("  " + "─" * 54)
    if images:
        for img in sorted(images):
            sz = round(img.stat().st_size / 1024, 1)
            print(f"  ✅ OK  {img.name:<40} {sz:>5} KB")
    else:
        print("  ⚠️  No photos yet — add them to /images/ and update the HTML.")
    print()

    # ── Photo slot guide ──
    if total_placeholders > 0:
        print("  📸 Photo Slot Guide")
        print("  " + "─" * 54)
        print(f"  {total_placeholders} placeholder(s) found across all pages.")
        print("  To add photos:")
        print("    1. Put your .jpg / .png files in the images/ folder")
        print("    2. Find <div class=\"photo-placeholder\"> in the HTML")
        print("    3. Replace it with: <img src=\"../images/yourfile.jpg\"/>")
        print("       (use src=\"images/yourfile.jpg\" in index.html)")
        print()

    # ── Summary ──
    total_kb = sum(f.stat().st_size for f in PAGES + ASSETS if f.exists()) / 1024
    manifest["summary"] = {
        "total_pages": len(PAGES), "total_assets": len(ASSETS),
        "total_size_kb": round(total_kb, 1),
        "photo_slots_remaining": total_placeholders,
        "all_files_present": all_ok,
    }
    print("  📊 Summary")
    print("  " + "─" * 54)
    print(f"  Pages:          {len(PAGES)}")
    print(f"  Assets:         {len(ASSETS)}")
    print(f"  Total size:     {round(total_kb,1)} KB")
    print(f"  Photo slots:    {total_placeholders} waiting for photos")
    print(f"  All present:    {'Yes ✅' if all_ok else 'No ❌'}")
    print()

    (ROOT / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print("  📋 Manifest written → manifest.json")
    print()
    print("  ✨ Open index.html in your browser to view the portfolio.")
    print("  💌 The Shankar page is page 5 — don't forget to show her!")
    print(sep)

if __name__ == "__main__":
    build()
