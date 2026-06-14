#!/usr/bin/env python3
"""Build per-section slide decks (PDF) from the Marrow digest content itself.
Renders Marrow-styled HTML slides and prints to PDF via Playwright chromium.
Big sections (pipelaying, valves) are split into two decks. Output:
assets/gwcl-sop/sections/<sid>/slides.pdf  (or slides-core.pdf / slides-mastery.pdf)"""
import json, os, re, html, sys

BASE = os.path.expanduser("~/Documents/Documents - Mac/Claude Code/Knowledge Management")
# argv: [resource-js] [out-dir] [accent-hex] [brand] [split-ids-csv]
SRC = os.path.join(BASE, sys.argv[1] if len(sys.argv) > 1 else "data/resources/water-distribution.js")
OUT = os.path.join(BASE, sys.argv[2] if len(sys.argv) > 2 else "assets/gwcl-sop/sections")
ACCENT = sys.argv[3] if len(sys.argv) > 3 else "#0E6E6B"
ACCENT_SOFT = sys.argv[4] if len(sys.argv) > 4 else "#E2EFEE"
BRAND = sys.argv[5] if len(sys.argv) > 5 else "Marrow · GWCL Distribution Operations SOP"
SPLIT = set((sys.argv[6].split(",") if len(sys.argv) > 6 and sys.argv[6] else ["pipelaying", "valves"]))

s = open(SRC).read()
m = re.search(r'sections:\s*(\[.*\])\s*\}\);\s*$', s, re.S)
SECTIONS = json.loads(m.group(1))

E = html.escape

CSS_TMPL = """
@page { size: A4 landscape; margin: 0; }
* { box-sizing: border-box; margin: 0; }
body { font-family: 'Hanken Grotesk', system-ui, sans-serif; color: #20211E; }
.slide { width: 1122px; height: 793px; page-break-after: always; position: relative;
  background: #FBF9F4; padding: 56px 64px 64px; overflow: hidden; display: flex; flex-direction: column; }
.slide.title-slide { background: #20211E; color: #FBF9F4; justify-content: center; }
.kicker { font-size: 13px; letter-spacing: .18em; text-transform: uppercase; font-weight: 700; color: #0E6E6B; margin-bottom: 10px; }
.title-slide .kicker { color: #7FB5B3; }
h1 { font-family: 'Newsreader', Georgia, serif; font-weight: 500; font-size: 54px; line-height: 1.08; letter-spacing: -0.5px; }
h2 { font-family: 'Newsreader', Georgia, serif; font-weight: 500; font-size: 34px; line-height: 1.12; margin-bottom: 22px; letter-spacing: -0.3px; }
.title-slide .sub { font-size: 19px; color: #C3C4BB; max-width: 60ch; margin-top: 18px; line-height: 1.5; }
.title-slide .meta { margin-top: 34px; font-size: 14px; color: #9FA097; }
.lead { font-family: 'Newsreader', Georgia, serif; font-size: 27px; line-height: 1.4; max-width: 62ch; }
p.body { font-size: 16.5px; line-height: 1.6; color: #55564F; margin-bottom: 12px; max-width: 78ch; }
.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 6px; }
.cards.one { grid-template-columns: 1fr; }
.card { background: #fff; border: 1px solid #E2DDD1; border-radius: 12px; padding: 14px 16px; font-size: 15.5px; line-height: 1.45; }
.card b.n { display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 8px; background: #E2EFEE; color: #0E6E6B; font-size: 13px; margin-right: 9px; }
.callout { border-left: 4px solid #0E6E6B; background: #E2EFEE; border-radius: 0 12px 12px 0; padding: 16px 20px; margin-top: 14px; }
.callout .lab { font-size: 11px; letter-spacing: .14em; text-transform: uppercase; font-weight: 700; color: #0E6E6B; margin-bottom: 5px; }
.callout p { font-family: 'Newsreader', Georgia, serif; font-size: 19px; font-style: italic; line-height: 1.45; }
.example { background: #fff; border: 1px solid #E2DDD1; border-radius: 12px; padding: 16px 20px; margin-top: 10px; }
.example .lab { font-size: 11px; letter-spacing: .14em; text-transform: uppercase; font-weight: 700; color: #8A8B82; margin-bottom: 6px; }
.example p { font-size: 15.5px; line-height: 1.55; color: #55564F; }
.answer { border-top: 1px dashed #D2CCBC; margin-top: 10px; padding-top: 10px; }
.sketch-wrap { flex: 1; display: flex; align-items: center; justify-content: center; background: #FBFCFE; border: 1px solid #E6EAF0; border-radius: 14px; padding: 14px; }
.sketch-wrap svg { width: 100%; height: 100%; max-height: 520px; }
.caption { font-size: 13px; color: #8A8B82; margin-top: 10px; line-height: 1.45; }
.cols { display: grid; gap: 12px; margin-top: 6px; }
.col { background: #fff; border: 1px solid #E2DDD1; border-radius: 12px; overflow: hidden; }
.col h4 { background: #E2EFEE; color: #0E6E6B; font-size: 14px; padding: 9px 13px; }
.col ul { list-style: none; padding: 10px 13px; }
.col li { font-size: 13.5px; line-height: 1.4; color: #55564F; padding: 4px 0 4px 14px; position: relative; }
.col li:before { content: ''; position: absolute; left: 0; top: 11px; width: 5px; height: 5px; border-radius: 50%; background: #0E6E6B; }
.flowrow { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 8px; }
.fstep { background: #fff; border: 1px solid #D2CCBC; border-radius: 11px; padding: 10px 14px; font-size: 14px; max-width: 240px; }
.fstep b { display: block; font-size: 14.5px; }
.fstep span { color: #8A8B82; font-size: 12.5px; }
.farrow { color: #0E6E6B; font-weight: 800; font-size: 18px; }
.footer { position: absolute; bottom: 22px; left: 64px; right: 64px; display: flex; justify-content: space-between;
  font-size: 11.5px; color: #8A8B82; border-top: 1px solid #E2DDD1; padding-top: 10px; }
table.dt { width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 8px; }
table.dt thead th { background: #0E6E6B; color: #fff; text-align: left; padding: 9px 13px; font-size: 13px; }
table.dt tbody th { text-align: left; background: #EFE9DA; padding: 9px 13px; border-bottom: 1px solid #E2DDD1; }
table.dt tbody td { padding: 9px 13px; border-bottom: 1px solid #E2DDD1; color: #55564F; }
table.dt tbody tr:nth-child(even) td { background: #F6F3EC; }
.title-slide .footer { border-color: #3A3E46; color: #9FA097; }
.srcs { font-size: 13.5px; color: #55564F; line-height: 1.7; }
"""

CSS = CSS_TMPL.replace("#0E6E6B", ACCENT).replace("#E2EFEE", ACCENT_SOFT)

def slide(body, title=None, kicker=None, footer_left=None, num=None, cls=""):
    footer_left = footer_left or BRAND
    h = f'<div class="slide {cls}">'
    if kicker: h += f'<div class="kicker">{E(kicker)}</div>'
    if title: h += f'<h2>{E(title)}</h2>'
    h += body
    h += f'<div class="footer"><span>{E(footer_left)}</span><span>{num if num is not None else ""}</span></div></div>'
    return h

def render_points(b, numbered=False):
    items = b.get("items", [])
    one = any(len(i) > 150 for i in items) or len(items) > 8
    h = f'<div class="cards{" one" if one and len(items)<=6 else ""}">'
    for i, it in enumerate(items):
        n = f'<b class="n">{i+1}</b>' if numbered else ""
        h += f'<div class="card">{n}{E(it)}</div>'
    return h + "</div>"

def render_diagram(spec):
    t = spec.get("type")
    h = ""
    if t == "flow":
        h += '<div class="flowrow">'
        steps = spec.get("steps", [])
        for i, st in enumerate(steps):
            h += f'<div class="fstep"><b>{i+1}. {E(st.get("label",""))}</b>'
            if st.get("sub"): h += f'<span>{E(st["sub"])}</span>'
            h += "</div>"
            if i < len(steps) - 1: h += '<span class="farrow">→</span>'
        h += "</div>"
    elif t == "compare":
        cols = spec.get("columns", [])
        h += f'<div class="cols" style="grid-template-columns: repeat({min(4,max(1,len(cols)))}, 1fr);">'
        for c in cols:
            h += f'<div class="col"><h4>{E(c.get("head",""))}</h4><ul>'
            for it in c.get("items", []): h += f"<li>{E(it)}</li>"
            h += "</ul></div>"
        h += "</div>"
    elif t == "layers":
        h += '<div class="cards one">'
        for i, l in enumerate(spec.get("layers", [])):
            h += f'<div class="card"><b class="n">{i+1}</b><b>{E(l.get("label",""))}</b>'
            if l.get("sub"): h += f' — <span style="color:#8A8B82">{E(l["sub"])}</span>'
            h += "</div>"
        h += "</div>"
    elif t == "hierarchy":
        h += f'<div class="cards one"><div class="card"><b>{E(spec.get("root",{}).get("label",""))}</b></div></div><div class="cards" style="grid-template-columns: repeat(3,1fr);">'
        for c in spec.get("children", []):
            h += f'<div class="card"><b>{E(c.get("label",""))}</b>'
            if c.get("sub"): h += f'<br><span style="color:#8A8B82;font-size:13px">{E(c["sub"])}</span>'
            h += "</div>"
        h += "</div>"
    elif t == "matrix":
        h += '<div class="cards">'
        for it in spec.get("items", []):
            h += f'<div class="card"><b>{E(it.get("label",""))}</b></div>'
        h += "</div>"
    elif t == "timeline":
        h += '<div class="cards one">'
        for it in spec.get("items", []):
            when = f'<b style="color:#0E6E6B">{E(it.get("when",""))}</b> · ' if it.get("when") else ""
            h += f'<div class="card">{when}<b>{E(it.get("label",""))}</b>'
            if it.get("sub"): h += f' — <span style="color:#8A8B82">{E(it["sub"])}</span>'
            h += "</div>"
        h += "</div>"
    if spec.get("caption"): h += f'<div class="caption">{E(spec["caption"])}</div>'
    return h

def layer_slides(sec, layer, num_start):
    """Greedy-pack a layer's blocks into slides; h/svg/diagram start new slides."""
    slides, cur, cur_title, budget = [], [], None, 0
    LIM = 9
    def flush():
        nonlocal cur, budget, cur_title
        if cur:
            slides.append((cur_title or layer.get("title", ""), "".join(cur)))
        cur, budget, cur_title = [], 0, cur_title
    for b in layer.get("blocks", []):
        t = b.get("type")
        if t == "h":
            flush(); cur_title = b.get("text", "")
        elif t == "svg":
            flush()
            body = f'<div class="sketch-wrap"><svg viewBox="{E(b.get("viewBox","0 0 760 340"))}" xmlns="http://www.w3.org/2000/svg">{b.get("body","")}</svg></div>'
            if b.get("caption"): body += f'<div class="caption">{E(b["caption"])}</div>'
            slides.append((b.get("title", cur_title or layer.get("title","")), body))
        elif t == "diagram":
            flush()
            spec = b.get("spec", {})
            slides.append((spec.get("title", cur_title or layer.get("title","")), render_diagram(spec)))
        elif t == "statute":
            flush()
            rows = ""
            for c in b.get("clauses", []):
                rows += (f'<div style="margin-bottom:12px"><div style="border-left:3px solid {ACCENT};'
                         f'background:#F6F3EC;padding:9px 13px;border-radius:0 8px 8px 0;font-family:Newsreader,serif;font-size:15px;line-height:1.55">'
                         f'<b style="color:{ACCENT}">{E(c.get("n",""))}</b> {E(c.get("quote",""))}</div>')
                if c.get("plain"):
                    rows += (f'<div style="margin:6px 0 0 16px;font-size:13.5px;color:#55564F;line-height:1.5">'
                             f'<b style="color:{ACCENT};font-size:10.5px;letter-spacing:.1em;text-transform:uppercase">In plain terms · </b>{E(c["plain"])}</div>')
                rows += "</div>"
            head = f'<div class="kicker" style="color:{ACCENT}">{E(b.get("act",""))}{(" · " + E(b.get("cite",""))) if b.get("cite") else ""}</div>'
            body = head + rows
            slides.append((b.get("heading", "The provision"), body))
        elif t == "table":
            flush()
            th = "".join(f"<th>{E(c)}</th>" for c in b.get("columns", []))
            trs = ""
            for r in b.get("rows", []):
                cells = "".join((f"<th>{E(str(c))}</th>" if i == 0 else f"<td>{E(str(c))}</td>") for i, c in enumerate(r))
                trs += f"<tr>{cells}</tr>"
            body = f'<table class="dt"><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table>'
            if b.get("caption"): body += f'<div class="caption">{E(b["caption"])}</div>'
            slides.append((b.get("title", cur_title or layer.get("title","")), body))
        else:
            w = 3
            if t == "lead": cur.append(f'<div class="lead">{E(b.get("text",""))}</div><div style="height:14px"></div>'); w = 3
            elif t == "p": cur.append(f'<p class="body">{E(b.get("text",""))}</p>'); w = 2 if len(b.get("text",""))<260 else 3
            elif t in ("points", "steps"):
                if b.get("title"): cur.append(f'<p class="body" style="font-weight:700;color:#20211E">{E(b["title"])}</p>')
                cur.append(render_points(b, numbered=(t=="steps"))); w = 1 + min(8, len(b.get("items",[]))) * 0.9
            elif t == "cite":
                cur.append(f'<div style="margin:10px 0;padding:9px 13px;border-left:3px solid {ACCENT};'
                           f'background:#F6F3EC;border-radius:0 8px 8px 0;font-family:Newsreader,serif;font-style:italic;'
                           f'font-size:15px;line-height:1.5;color:#20211E">&#8220;{E(b.get("quote",""))}&#8221;'
                           f'<div style="margin-top:5px;font-style:normal;font-size:11px;font-weight:700;text-transform:uppercase;'
                           f'letter-spacing:.04em;color:{ACCENT}">{E(b.get("ref",""))}</div></div>'); w = 2.5
            elif t == "callout":
                cur.append(f'<div class="callout"><div class="lab">{E(b.get("label","Key insight"))}</div><p>{E(b.get("text",""))}</p></div>'); w = 2.5
            elif t == "example":
                cur.append(f'<div class="example"><div class="lab">⚡ {E(b.get("title","In practice"))}</div><p>{E(b.get("text",""))}</p></div>'); w = 3.5
            elif t == "exercise":
                cur.append(f'<div class="example"><div class="lab">◎ Try it</div><p style="font-weight:600;color:#20211E">{E(b.get("prompt",""))}</p>'
                           f'<div class="answer"><div class="lab">Model answer</div><p>{E(b.get("answer",""))}</p></div></div>'); w = 5
            budget += w
            if budget >= LIM: flush()
    flush()
    out = []
    for i, (title, body) in enumerate(slides):
        out.append(slide(body, title=title, kicker=f'{sec["name"]} · {layer.get("title","")}',
                         footer_left=f'Marrow · {sec["name"]}', num=num_start + i))
    return out

def build_deck(sec, layers, part_label=None):
    name = sec["name"]
    n_sl = 0
    slides_html = []
    # title slide
    tl = f'<h1>{E(name)}</h1>'
    if part_label: tl += f'<div class="sub" style="color:#7FB5B3;font-weight:600">{E(part_label)}</div>'
    tl += f'<div class="sub">{E(sec.get("summary",""))}</div>'
    mins = sum(l.get("minutes", 0) for l in layers)
    tl += f'<div class="meta">{html.escape(BRAND.split("·")[-1].strip())} · {len(layers)} parts · ~{mins} min of study · {len(sec.get("cards",[]))} flashcards</div>'
    slides_html.append(slide(tl, cls="title-slide", footer_left="Marrow Knowledge · generated from the source + research", num=None))
    n_sl = 1
    for l in layers:
        ls = layer_slides(sec, l, n_sl + 1)
        slides_html += ls; n_sl += len(ls)
        srcs = l.get("sources", [])
        if srcs:
            body = '<div class="srcs">' + "".join(
                f'• <b>{E(x.get("title","") if isinstance(x,dict) else str(x))}</b>' + ((f' — {E(x["author"])}' if isinstance(x,dict) and x.get("author") else "")) + ((f' · {E(x["note"])}' if isinstance(x,dict) and x.get("note") else "")) + "<br>"
                for x in srcs) + "</div>"
            slides_html.append(slide(body, title="Sources & further reading", kicker=f'{name} · {l.get("title","")}',
                                     footer_left=f'Marrow · {name}', num=n_sl + 1))
            n_sl += 1
    return ("<!doctype html><html><head><meta charset='utf-8'>"
            "<link href='https://fonts.googleapis.com/css2?family=Newsreader:wght@400;500&family=Hanken+Grotesk:wght@400;600;700&display=swap' rel='stylesheet'>"
            f"<style>{CSS}</style></head><body>{''.join(slides_html)}</body></html>")

jobs = []  # (sid, filename, html)
for sec in SECTIONS:
    sid = sec["id"]
    layers = sec.get("digests", [])
    if sid in SPLIT and len(layers) >= 4:
        jobs.append((sid, "slides-core.pdf", build_deck(sec, layers[:2], "Part 1 — The Gist & Core Mechanics")))
        jobs.append((sid, "slides-mastery.pdf", build_deck(sec, layers[2:], "Part 2 — Deep Dive & Mastery")))
    else:
        jobs.append((sid, "slides.pdf", build_deck(sec, layers)))

from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch()
    page = b.new_page()
    for sid, fname, doc in jobs:
        d = os.path.join(OUT, sid); os.makedirs(d, exist_ok=True)
        tmp = os.path.join(d, "_deck.html")
        open(tmp, "w").write(doc)
        page.goto("file://" + tmp)
        page.wait_for_load_state("networkidle")
        page.pdf(path=os.path.join(d, fname), width="1122px", height="793px",
                 print_background=True, page_ranges="")
        os.remove(tmp)
        print("built", sid, fname, os.path.getsize(os.path.join(d, fname)), "bytes", flush=True)
    b.close()
print("DONE", len(jobs), "decks")
