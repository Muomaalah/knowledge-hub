#!/usr/bin/env python3
"""PPA notebook: import deep research, generate + download mind map, then one
max-quantity quiz per procurement section. Manifest-resumable."""
import json, os, subprocess, time

NLM = os.path.expanduser("~/bin/notebooklm")
BASE = os.path.expanduser("~/Documents/Documents - Mac/Claude Code/Knowledge Management")
OUT = os.path.join(BASE, "assets/ppa")
MAN = os.path.join(OUT, "quiz-manifest.json")
os.makedirs(OUT, exist_ok=True)

def run(*a, timeout=300):
    r = subprocess.run([NLM, *a], capture_output=True, text=True, timeout=timeout)
    return r.returncode, (r.stdout or "") + (r.stderr or "")
def jext(out):
    try:
        i = out.find("{"); j = out.rfind("}")
        return json.loads(out[i:j+1])
    except Exception: return None
def log(*a): print(time.strftime("%H:%M:%S"), *a, flush=True)

# context -> PPA notebook
rc, out = run("list", "--json")
d = jext(out) or {}
nb = next((n["id"] for n in d.get("notebooks", []) if "Marrow: Ghana Public Procurement" in (n.get("title") or "")), None)
log("notebook:", nb)
run("use", nb)

# 1) finish deep research import (tolerate partial-import RPC errors)
log("importing deep research…")
rc, out = run("research", "wait", "--import-all", timeout=1800)
log("research import rc=", rc, out[-160:].replace("\n", " "))

# 2) mind map (sync) + download
run("generate", "mind-map", timeout=300)
rc, out = run("download", "mind-map", os.path.join(OUT, "mind-map.json"), timeout=300)
log("mind map:", out[-80:].replace("\n", " "))

# 3) quizzes per section
FOCUS = {
  "foundations": "the purpose, objects and scope of Ghana's Public Procurement Act 663, its structure and Schedules, the PPA Board functions, and the reform history: Act 914 of 2016, Act 1139 of 2025, L.I. 2516 thresholds",
  "structures": "procurement entities, heads of entity, Entity Tender Committees and tender review committees in Ghana, their roles, jurisdiction and the approval chain",
  "methods": "the procurement methods under Act 663: competitive tendering national and international, two-stage tendering, restricted tendering, single-source procurement, request for quotations, framework agreements; the legal conditions for each",
  "process": "the tendering procedure under Act 663: procurement plans, invitation and notices, tender documents, submission, opening, evaluation, approval, award, contract signature, GHANEPS",
  "thresholds": "procurement thresholds in Ghana: the Second, Third and Fifth Schedules, L.I. 2516 of 2025, international competitive tendering thresholds for goods works and technical services, approval authority bands, prohibition on splitting procurement",
  "commitment": "commitment authorisation and commitment control in Ghana: section 24A added by Act 1139 of 2025, the Public Financial Management Act 921, GIFMIS, allotments, purchase orders, sanctions for unfunded commitments",
  "review": "review and remedies under Ghana's Public Procurement Act: complaints to the procurement entity and the Authority, timelines, suspension, remedies, and disposal of stores and equipment",
  "integrity": "offences, corrupt practices and sanctions in Ghanaian public procurement, blacklisting and debarment, procurement audits, single-source abuse, contract splitting and other red flags",
}
def load():
    try: return json.load(open(MAN))
    except Exception: return {}
def save(m): json.dump(m, open(MAN, "w"), indent=2)

m = load()
for sid, focus in FOCUS.items():
    st = m.get(sid, {})
    if st.get("artifactId") and st.get("status") in ("generating", "downloaded"): continue
    prompt = ("Create as many exam questions as possible covering EVERY aspect of this topic only: "
              + focus + ". Mix recall, application and scenario questions grounded in the Acts and official sources.")
    for attempt in (1, 2, 3):
        rc, out = run("generate", "quiz", prompt, "--quantity", "more", "--difficulty", "medium", "--json")
        d = jext(out)
        aid = (d or {}).get("task_id") or (d or {}).get("artifact_id")
        if aid and not (d or {}).get("error"):
            m[sid] = {"artifactId": aid, "status": "generating"}; save(m); log("enqueued", sid, aid[:8]); break
        log("enqueue retry", sid, str(d)[:90]); time.sleep(75 * attempt)
    else:
        m[sid] = {"artifactId": None, "status": "enqueue-failed"}; save(m)
    time.sleep(22)

deadline = time.time() + 70 * 60
while time.time() < deadline:
    pend = {s: st for s, st in m.items() if st.get("artifactId") and st.get("status") != "downloaded"}
    if not pend: break
    rc, out = run("artifact", "list", "--json", timeout=120)
    d = jext(out) or {}
    stat = {a.get("id", "")[:8]: a.get("status") for a in d.get("artifacts", [])}
    for sid, st in pend.items():
        if stat.get(st["artifactId"][:8]) == "completed":
            dd = os.path.join(OUT, "sections", sid); os.makedirs(dd, exist_ok=True)
            dest = os.path.join(dd, "quiz.json")
            run("download", "quiz", dest, "-a", st["artifactId"], timeout=300)
            if os.path.exists(dest) and os.path.getsize(dest) > 200:
                st["status"] = "downloaded"; log("downloaded", sid)
            save(m)
    left = [s for s, st in m.items() if st.get("status") == "generating"]
    log("waiting on", len(left), left[:8])
    if not left: break
    time.sleep(50)

log("FINAL:", json.dumps({s: st.get("status") for s, st in m.items()}))
