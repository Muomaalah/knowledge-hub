# Knowledge Hub

A personal knowledge-consolidation web app — a calm, editorial study library that distils dense
source material into layered, quote-grounded digests with spaced repetition, quizzes, worked
scenarios and slide decks.

**Live:** https://muomaalah.github.io/knowledge-hub/

## Subjects

- **Water Distribution** — the full GWCL Distribution-Operations SOP (bursts, pipe laying, pressure
  testing, disinfection, valves, metering, new connections).
- **Procurement** — Ghana's Public Procurement Act (Act 663, as amended by Act 914 & Act 1139) and
  the Regulations (L.I. 2466 & the L.I. 2516 thresholds), every quote verified verbatim.
- **Public Financial Management** — the PFM Act (Act 921) and the Public Investment Management
  Regulations (L.I. 2411), focused on how public infrastructure is appraised, funded and managed.
- **Contract Management**, **Project Management**, **Leadership** — starter tracks.

## How it works

Each subject → resources → sections, and each section has **six progressive digest layers**
(Gist → Core Mechanics → Deep Dive → Edge Cases & Cross-References → Worked Scenarios →
Connections & Mastery) with verbatim supporting quotes, GWCL worked scenarios, diagrams, tables,
spaced-repetition flashcards, section quizzes and a lecture slide deck. A global **keyword search**
(press `/` or ⌘K) spans every section, quote, scenario and card.

## Tech

A static site — HTML + React 18 (UMD) + in-browser Babel, **no build step**. All content is baked
into self-registering data files; there is no server or API key at runtime.

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Sources

Legal content is grounded in official texts (the Acts and Legislative Instruments published by the
Parliament of Ghana, the Public Procurement Authority and the Ministry of Finance). Quotes are
verified word-for-word against the source instruments.
