#!/usr/bin/env python3
"""Generate a max-quantity NotebookLM quiz per SOP section, download each by
artifact id into assets/gwcl-sop/sections/<sid>/quiz.json. Resumable via manifest."""
import json, os, subprocess, time

NLM = os.path.expanduser("~/bin/notebooklm")
BASE = os.path.expanduser("~/Documents/Documents - Mac/Claude Code/Knowledge Management")
OUT = os.path.join(BASE, "assets/gwcl-sop/sections")
ROUND = os.environ.get("QUIZ_ROUND", "1")
SUFFIX = "" if ROUND == "1" else ROUND
MANIFEST = os.path.join(OUT, f"quiz-manifest{SUFFIX}.json")
os.makedirs(OUT, exist_ok=True)

FOCUS = {
  "bursts": "bursts and leakages: failure types, causes, the 8-step repair procedure, material-specific repairs (uPVC, HDPE, asbestos cement, steel), notification rules, alternative supply after 24 hours, GIS recording",
  "pipelaying": "pipe laying: excavation, pipe handling and storage, sand bedding, jointing including HDPE welding, thrust blocks and anchors, backfilling and compaction, stream crossings, asset marking, surface reinstatement",
  "pressure": "pressure testing of pipelines inside the trench: preparation, filling, air release, test pressures, hold durations, acceptance criteria",
  "disinfection": "disinfection and recommissioning of mains: chlorine dosing, contact times, residuals, flushing after disinfection, bacteriological sampling",
  "flushing": "flushing of pipelines: pre-flushing, procedure, velocities, washouts and hydrants",
  "valves": "valves and fire hydrants: gate/sluice valves, butterfly valves, seat types, air valves, washouts, PRVs, hydrants, installation procedures on uPVC and HDPE, preventive maintenance",
  "metering": "water meter installation: guidelines, mechanical below DN50, mechanical DN50+, electromagnetic DN50+, strainers, straight lengths, meter chambers",
  "connections": "new service connections: application procedure, NSC procedure, tapping the main, materials, road crossings, operating procedure for water connection",
}

def run(*args, timeout=300):
    r = subprocess.run([NLM, *args], capture_output=True, text=True, timeout=timeout)
    return r.returncode, (r.stdout or "") + (r.stderr or "")

def jext(out):
    try:
        a = out.find("{"); b = out.rfind("}")
        return json.loads(out[a:b+1])
    except Exception:
        return None

def log(*a): print(time.strftime("%H:%M:%S"), *a, flush=True)

def load():
    try: return json.load(open(MANIFEST))
    except Exception: return {}

def save(m): json.dump(m, open(MANIFEST, "w"), indent=2)

m = load()
# pre-registered: the bursts quiz already enqueued manually
if ROUND == "1":
    m.setdefault("bursts", {"artifactId": "ae79802f-be0a-47ee-b68c-5631335fac6b", "status": "generating"})

for sid, focus in FOCUS.items():
    st = m.get(sid, {})
    if st.get("status") in ("generating", "downloaded") and st.get("artifactId"): continue
    if ROUND == "1":
        prompt = ("Create as many exam questions as possible covering EVERY aspect of this topic only: "
              + focus + ". Mix recall, application and scenario questions. Do not cover other chapters.")
    else:
        prompt = ("Create as many HARD, scenario-based exam questions as possible on this topic only: "
              + focus + ". Field judgement calls, tricky edge cases, applied calculations. Avoid repeating obvious recall questions. Do not cover other chapters.")
    attempts = 0
    while attempts < 4:
        attempts += 1
        rc, out = run("generate", "quiz", prompt, "--quantity", "more", "--difficulty", ("medium" if ROUND == "1" else "hard"), "--json")
        d = jext(out)
        aid = (d or {}).get("task_id") or (d or {}).get("artifact_id") or (d or {}).get("id")
        if aid and not (d or {}).get("error"):
            m[sid] = {"artifactId": aid, "status": "generating"}
            save(m); log("enqueued", sid, "->", aid[:8])
            break
        wait_s = 90 * attempts
        log("enqueue failed", sid, str(d)[:100], "— retrying in", wait_s, "s")
        time.sleep(wait_s)
    else:
        m[sid] = {"artifactId": None, "status": "enqueue-failed"}; save(m)
    time.sleep(25)  # stagger

# poll + download
deadline = time.time() + 75 * 60
while time.time() < deadline:
    pending = {sid: st for sid, st in m.items() if st.get("artifactId") and st.get("status") != "downloaded"}
    if not pending: break
    rc, out = run("artifact", "list", "--json", timeout=120)
    d = jext(out) or {}
    statuses = {a.get("id", "")[:8]: a.get("status") for a in d.get("artifacts", [])}
    for sid, st in pending.items():
        s = statuses.get(st["artifactId"][:8])
        if s == "completed":
            dd = os.path.join(OUT, sid); os.makedirs(dd, exist_ok=True)
            dest = os.path.join(dd, f"quiz{SUFFIX}.json")
            run("download", "quiz", dest, "-a", st["artifactId"], timeout=300)
            if os.path.exists(dest) and os.path.getsize(dest) > 200:
                st["status"] = "downloaded"; log("downloaded", sid)
            save(m)
    left = [s for s, st in m.items() if st.get("status") == "generating"]
    log("waiting on", len(left), left)
    if not left: break
    time.sleep(50)

log("FINAL:", json.dumps({s: st.get("status") for s, st in m.items()}))
