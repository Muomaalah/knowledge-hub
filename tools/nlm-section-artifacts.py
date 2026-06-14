#!/usr/bin/env python3
"""Generate per-section slide decks + max-quantity quizzes from the GWCL SOP
notebook, download each by artifact id, write a manifest. Resilient to rate
limits (staggered enqueue + retries); idempotent via the manifest."""
import json, os, subprocess, sys, time

NLM = os.path.expanduser("~/bin/notebooklm")
BASE = os.path.expanduser("~/Documents/Documents - Mac/Claude Code/Knowledge Management")
OUT = os.path.join(BASE, "assets/gwcl-sop/sections")
MANIFEST = os.path.join(OUT, "manifest.json")
os.makedirs(OUT, exist_ok=True)

SECTIONS = {
  "bursts": "Bursts and Leakages: failure types (mains, tanks, service connections, appurtenances), causes, the 8-step repair procedure, material-specific repairs for uPVC, HDPE, asbestos cement and steel, general repair rules, customer notification and alternative supply, GIS recording",
  "pressure": "Pressure Testing of water pipelines inside the trench: preparation, filling and air release, test pressures, hold durations, acceptance criteria, safety during testing",
  "disinfection": "Disinfection of pipelines and recommissioning: chlorine dosing, contact time, residuals, flushing after disinfection, bacteriological sampling, returning mains to service",
  "flushing": "Flushing of pipelines: pre-flushing checks, the flushing procedure, flushing velocities, use of washouts and hydrants, when flushing is required",
  "metering": "Water meter installation: general guidelines, mechanical meters below DN50, mechanical meters DN50 and above, electromagnetic meters DN50 and above, strainers, straight lengths, meter chambers and protection",
  "connections": "New Service Connections: application and approval procedure, the NSC procedure, tapping the main, materials (saddles, ferrules, corporation stops), road crossings, operating procedure for water connection",
}
SPLITS = {
  "pipelaying": [
    ("laying", "Pipe laying earthworks: general guidelines for extension of mains, excavation, pipe handling and storage, sand bedding, laying and jointing including HDPE welding, and interconnections"),
    ("siteworks", "Pipe laying site works: thrust blocks and anchors, backfilling and compaction, placement of washouts and valves, stream crossings and chambers, asset marking, and surface reinstatement"),
  ],
  "valves": [
    ("types", "Valves and fire hydrants - types and applications: gate and sluice valves, butterfly valves for large diameters, resilient versus metal-to-metal seals, air valves, washouts, pressure reducing valves, fire hydrants, transport and storage of valves"),
    ("install", "Valves - installation and maintenance: installation procedure on uPVC pipelines, on HDPE pipelines and on steel pipelines, thrust blocks, low-pressure leak checks and flushing after installation, valve chambers and protection, preventive maintenance schedule for pipes, specials and hydrants"),
  ],
}

def run(*args, timeout=240):
    r = subprocess.run([NLM, *args], capture_output=True, text=True, timeout=timeout)
    return r.returncode, (r.stdout or "") + (r.stderr or "")

def jrun(*args, timeout=240):
    rc, out = run(*args, timeout=timeout)
    try:
        a = out.find("{"); b = out.rfind("}")
        if a == -1:
            a = out.find("["); b = out.rfind("]")
        return rc, json.loads(out[a:b+1])
    except Exception:
        return rc, None

def load_manifest():
    try: return json.load(open(MANIFEST))
    except Exception: return {"items": []}

def save_manifest(m): json.dump(m, open(MANIFEST, "w"), indent=2)

def log(*a):
    print(time.strftime("%H:%M:%S"), *a, flush=True)

# ---- build job list ----
jobs = []  # {key, kind, sid, part, prompt}
for sid, focus in SECTIONS.items():
    jobs.append({"key": f"deck:{sid}", "kind": "slide-deck", "sid": sid, "part": "", "prompt":
        f"Create a focused training slide deck covering ONLY this topic and ALL of its aspects: {focus}. Do not cover other chapters. Use clear field-crew language with concrete numbers and procedures."})
for sid, parts in SPLITS.items():
    for part, focus in parts:
        jobs.append({"key": f"deck:{sid}:{part}", "kind": "slide-deck", "sid": sid, "part": part, "prompt":
            f"Create a focused training slide deck covering ONLY this topic and ALL of its aspects: {focus}. Do not cover other chapters. Use clear field-crew language with concrete numbers and procedures."})
for sid in list(SECTIONS.keys()) + list(SPLITS.keys()):
    jobs.append({"key": f"quiz:{sid}", "kind": "quiz", "sid": sid, "part": "", "prompt":
        f"Create as many exam questions as possible covering EVERY aspect of this topic only: " +
        (SECTIONS.get(sid) or " ; ".join(f for _, f in SPLITS[sid])) +
        ". Mix recall, application and scenario questions. Do not cover other chapters."})

manifest = load_manifest()
done_keys = {it["key"] for it in manifest["items"] if it.get("status") == "downloaded"}
enq_keys = {it["key"]: it for it in manifest["items"]}

# ---- enqueue (staggered) ----
for j in jobs:
    if j["key"] in done_keys: continue
    it = enq_keys.get(j["key"])
    if it and it.get("artifactId"):  # already enqueued in a previous run
        continue
    args = ["generate", j["kind"], j["prompt"], "--json"]
    if j["kind"] == "quiz":
        args += ["--quantity", "more", "--difficulty", "medium"]
    else:
        args += ["--format", "detailed"]
    rc, data = jrun(*args, timeout=300)
    aid = (data or {}).get("artifact_id") or (data or {}).get("id")
    if not aid:
        # one retry after a pause (rate limit)
        log("enqueue retry for", j["key"])
        time.sleep(45)
        rc, data = jrun(*args, timeout=300)
        aid = (data or {}).get("artifact_id") or (data or {}).get("id")
    if aid:
        log("enqueued", j["key"], "->", aid)
        rec = {**j, "artifactId": aid, "status": "generating"}
        manifest["items"] = [x for x in manifest["items"] if x["key"] != j["key"]] + [rec]
        save_manifest(manifest)
    else:
        log("ENQUEUE FAILED", j["key"], str(data)[:160])
        rec = {**j, "artifactId": None, "status": "enqueue-failed"}
        manifest["items"] = [x for x in manifest["items"] if x["key"] != j["key"]] + [rec]
        save_manifest(manifest)
    time.sleep(18)  # stagger to dodge rate limits

# ---- poll + download ----
deadline = time.time() + 100 * 60
while time.time() < deadline:
    manifest = load_manifest()
    pending = [it for it in manifest["items"] if it.get("artifactId") and it.get("status") in ("generating", "completed")]
    if not pending:
        break
    rc, data = jrun("artifact", "list", "--json", timeout=120)
    statuses = {}
    if data and isinstance(data, dict):
        for a in data.get("artifacts", []):
            statuses[a.get("id", "")[:8]] = a.get("status")
    changed = False
    for it in manifest["items"]:
        aid = it.get("artifactId")
        if not aid or it.get("status") == "downloaded": continue
        st = statuses.get(aid[:8])
        if st == "completed":
            sid_dir = os.path.join(OUT, it["sid"]); os.makedirs(sid_dir, exist_ok=True)
            if it["kind"] == "slide-deck":
                fname = f"slides{('-' + it['part']) if it['part'] else ''}.pdf"
            else:
                fname = "quiz.json"
            dest = os.path.join(sid_dir, fname)
            rc2, out2 = run("download", it["kind"], dest, "-a", aid, timeout=600)
            if os.path.exists(dest) and os.path.getsize(dest) > 1000:
                it["status"] = "downloaded"; it["file"] = os.path.relpath(dest, BASE)
                log("downloaded", it["key"], "->", it["file"])
            else:
                it["status"] = "completed"  # retry next poll
                log("download retry later", it["key"], out2[-120:].replace("\n", " "))
            changed = True
    if changed: save_manifest(manifest)
    remaining = [it["key"] for it in manifest["items"] if it.get("status") in ("generating", "completed")]
    log("waiting on", len(remaining), remaining[:6])
    if not remaining: break
    time.sleep(60)

manifest = load_manifest()
counts = {}
for it in manifest["items"]: counts[it.get("status", "?")] = counts.get(it.get("status", "?"), 0) + 1
log("FINAL:", json.dumps(counts))
print("MANIFEST:", MANIFEST)
