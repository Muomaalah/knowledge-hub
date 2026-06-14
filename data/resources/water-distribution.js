/* Resource: GWCL Standard Operating Procedure for Distribution Operations (2023),
   distilled section-by-section into deep layered digests (L1 Gist -> L2 Core Mechanics
   -> L3 Deep Dive -> L4 Connections & Mastery) with schematic diagrams AND bespoke
   illustrative SVG sketches, plus flashcards. Authored by Claude from the full SOP +
   web research (AWWA, IWA, WHO, DIPRA, PPI). */
registerResource("water", {
  id: "gwcl-sop",
  title: "GWCL Distribution Operations SOP",
  author: "Ghana Water Company Ltd · Oct 2023",
  kind: "pdf",
  sourceMeta: "GWCL Standard Operating Procedure for Distribution Operations — October 2023 (63 pp)",
  blurb: "The field playbook for running a treated-water network: finding and repairing failures, laying and testing mains, controlling flow, metering, and connecting customers — every section taken from first principles to mastery.",
  sections: [
  {
    "id": "bursts",
    "name": "Bursts & Leakages",
    "summary": "How a crew finds, isolates, repairs and records a pipe failure — and why discipline beats speed.",
    "cards": [
      {
        "q": "What is the very first thing the distribution team must do once a burst is confirmed for repair?",
        "a": "Mobilise — arrange transport, materials, machinery, tools and equipment; locate the defective pipe section; properly ISOLATE the pipeline; and clear the site. Nothing safe happens on a pressurised, un-isolated main."
      },
      {
        "q": "When must GWCL arrange an ALTERNATIVE water supply to the affected area?",
        "a": "When repair works are expected to exceed 24 hours. The crew also notifies regional management for critical pipelines and seeks permission from authorities to work in sensitive areas."
      },
      {
        "q": "Which five situation-specific factors decide the repair items and method?",
        "a": "(1) The function of the pipeline in the network, (2) size and material of the pipe, (3) depth of the pipeline, (4) subsoil water table, and (5) other unforeseen factors."
      },
      {
        "q": "What must a customer-interruption notification contain?",
        "a": "Time of interruption and affected areas; a brief simple reason; estimated completion/restoration time; contact details for the District/Region; and advice on water conservation and flushing. It is issued with the Communications Department."
      },
      {
        "q": "Decision rule: when do you CLAMP a defect versus REPLACE the section?",
        "a": "Clamp a pinhole (and small cracks on steel). Replace the section for a crack, brittle failure or joint failure. A defective coupling is simply removed and replaced with an appropriate coupling."
      },
      {
        "q": "How is a small uPVC pipe (D < 50 mm) with a crack repaired?",
        "a": "Cut out the damaged section; cut a new pipe of length + 3D; open sockets of 1.5D at both ends of the new section; then glue the new section in to replace the cut-out piece."
      },
      {
        "q": "How is a large HDPE pipe (D > 110 mm) with a crack repaired?",
        "a": "Cut out the damaged section; measure and cut a new section and align it; then trim, heat and weld (butt-fusion) the pipe ends using the appropriate technology — a fused joint as strong as the parent pipe."
      },
      {
        "q": "Why must you never CUT an asbestos-cement (AC) pipe, and how is an AC length replaced?",
        "a": "Cutting AC releases hazardous asbestos fibres. Instead, break the JOINTS to remove the entire pipe length, then replace with new uPVC or HDPE pipe and two couplings."
      },
      {
        "q": "How is a pinhole in a STEEL pipe repaired permanently?",
        "a": "Patch and weld: cut a steel plate of the same thickness as the pipe, place it over the hole, weld around all edges of the plate, then coat the repaired area with anti-rust paint."
      },
      {
        "q": "List the seven general rules when repairing any pipe burst.",
        "a": "(1) Correct measurements with allowance for pipe expansion; (2) avoid cutting AC pipe; (3) lubricate coupling sealing rings if needed; (4) ensure good alignment of couplings and pipes; (5) tighten all bolts to required torque; (6) grease/lubricate bolts and nuts against corrosion; (7) restore any damaged coatings on exposed pipes and fittings."
      },
      {
        "q": "What three things must adequate workspace around the exposed pipe allow for?",
        "a": "(i) Detailed inspection around the pipe, (ii) provision of a sump for continuous operation of a drainage (dewatering) pump, and (iii) safe, effective movement of workmen, material and equipment."
      },
      {
        "q": "Before any digging starts, what site-protection step is mandatory?",
        "a": "Secure the site with road barriers and signs and carry out traffic diversion measures in accordance with the GWCL Health and Safety Manual — protect people first, pipe second."
      }
    ],
    "digests": [
      {
        "tier": 1,
        "title": "The Gist",
        "minutes": 2,
        "buildsOn": "",
        "recap": "",
        "teaser": "A burst main is a race against water loss and angry customers — but the crews who win are the ones who slow down at the right moments.",
        "blocks": [
          {
            "type": "lead",
            "text": "A pipe failure is not fixed by speed alone — it is fixed by a disciplined sequence: find it, isolate it, expose it safely, match the repair to the material, and record it."
          },
          {
            "type": "points",
            "title": "Five things to carry away",
            "items": [
              "Sequence beats panic. Mobilise → notify → isolate → protect site → excavate → assess → repair → restore. Skipping a step is how crews flood streets or injure people.",
              "Isolation comes before excavation. You never dig into a pressurised main; close the right valves first so the failure point goes dead.",
              "The repair is chosen by the pipe, not by habit. Material (uPVC, HDPE, AC, steel), the type of failure (pinhole vs crack vs joint), and the diameter together pick the method.",
              "Clamp the pinhole, replace the crack. A pinhole gets a centralised clamp torqued down; a crack or brittle/joint failure means cutting out and replacing the section.",
              "Never cut AC pipe — break the joints. Cutting asbestos cement releases fibres; remove the whole length and re-pipe in uPVC or HDPE."
            ]
          }
        ],
        "sources": []
      },
      {
        "tier": 2,
        "title": "Core Mechanics",
        "minutes": 9,
        "buildsOn": "The Gist",
        "recap": "You know the eight-step spine — mobilise, notify, isolate, protect, excavate, assess, repair, restore — and the golden rule that the pipe material chooses the repair.",
        "teaser": "Now we walk the trench: how isolation actually kills the pressure, why dewatering keeps the joint dry enough to glue or weld, and how a crew reads a defect to pick clamp-or-replace.",
        "blocks": [
          {
            "type": "lead",
            "text": "Think of a burst repair as a surgery: you stop the bleeding (isolate), open and drain the wound (excavate and dewater), diagnose the tissue (assess material and failure type), then choose the stitch that matches the flesh (clamp, glue, fuse or weld)."
          },
          {
            "type": "h",
            "text": "Step 1 — Stop the bleeding: isolation before anything else"
          },
          {
            "type": "p",
            "text": "A live distribution main can sit at 2–6 bar. At that pressure a 50 mm crack throws water fast enough to undercut a road and bury a careless digger. So the team first arranges transport, materials and tools, locates the exact defective section using maps, in-house knowledge and leak-location technology, and then closes the valves that ring-fence the failure. Only when the pipe at the failure point is dead does excavation begin."
          },
          {
            "type": "h",
            "text": "Step 2 — Open and drain: excavation, workspace and dewatering"
          },
          {
            "type": "p",
            "text": "Tools are chosen for the soil, the main size and the burial depth, and the crew digs carefully to avoid striking telecom ducts, power or other utilities. The hole is deliberately oversized — an adequate workspace must let workers inspect right around the pipe, house a sump where a drainage pump runs continuously, and let people and materials move safely. The pump's discharge is checked for free outflow so the trench does not re-flood and the surroundings are not damaged."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "The eight-step burst-repair spine",
              "orientation": "vertical",
              "steps": [
                {
                  "label": "Mobilise",
                  "sub": "Transport, tools, materials; locate the section"
                },
                {
                  "label": "Notify",
                  "sub": "Regional mgmt, authorities, customers (>24h = alt supply)"
                },
                {
                  "label": "Isolate",
                  "sub": "Close valves — kill pressure at the failure"
                },
                {
                  "label": "Protect site",
                  "sub": "Barriers, signs, traffic diversion (H&S Manual)"
                },
                {
                  "label": "Excavate",
                  "sub": "Right tools; avoid other utilities"
                },
                {
                  "label": "Dewater & assess",
                  "sub": "Sump + pump; inspect material & failure type"
                },
                {
                  "label": "Repair",
                  "sub": "Clamp / glue / fuse / weld to match the pipe"
                },
                {
                  "label": "Restore",
                  "sub": "Recharge, flush, reinstate surface, record"
                }
              ],
              "caption": "Every burst follows this spine. The order is the safety system — isolation always precedes excavation, protection precedes digging."
            }
          },
          {
            "type": "h",
            "text": "Step 3 — Diagnose then stitch: reading the defect"
          },
          {
            "type": "p",
            "text": "After the pipe is exposed and dry, the crew makes a detailed assessment. Two questions drive everything: what is the pipe made of, and how has it failed? A pinhole is a tiny perforation that a centralised clamp (with an insertion rubber if needed) can seal once bolts are torqued down. A crack, brittle failure or joint failure is structural — the weakened length must be cut out and replaced. A defective coupling is just unbolted and swapped for a sound one."
          },
          {
            "type": "svg",
            "title": "Pinhole vs crack — why one is clamped and one is replaced",
            "caption": "A pinhole is a point leak the parent wall can still carry; a crack has lost wall strength along a line, so the section must be replaced.",
            "viewBox": "0 0 760 340",
            "body": "<rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><defs><linearGradient id=\"bursts-2-8-bursts-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><linearGradient id=\"bursts-2-8-bursts-pipe\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E0E6ED\"/><stop offset=\"1\" stop-color=\"#9AA3AE\"/></linearGradient></defs><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Reading the defect: point leak vs structural line</text><g><text x=\"150\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#0E6E6B\" text-anchor=\"middle\">PINHOLE  →  CLAMP</text><rect x=\"40\" y=\"90\" width=\"220\" height=\"70\" rx=\"10\" fill=\"url(#bursts-2-8-bursts-pipe)\" stroke=\"#9AA3AE\"/><rect x=\"40\" y=\"108\" width=\"220\" height=\"34\" fill=\"url(#bursts-2-8-bursts-water)\" opacity=\"0.85\"/><circle cx=\"150\" cy=\"125\" r=\"3\" fill=\"#C0392B\"/><path d=\"M150 122 L150 80\" stroke=\"#1A7FAA\" stroke-width=\"3\"/><path d=\"M150 80 l-4 8 M150 80 l4 8\" stroke=\"#1A7FAA\" stroke-width=\"3\" fill=\"none\"/><rect x=\"126\" y=\"96\" width=\"48\" height=\"58\" rx=\"6\" fill=\"none\" stroke=\"#2C7A4B\" stroke-width=\"4\"/><text x=\"150\" y=\"186\" font-size=\"12\" fill=\"#1B3A5C\" text-anchor=\"middle\">Wall still strong: centralise</text><text x=\"150\" y=\"202\" font-size=\"12\" fill=\"#1B3A5C\" text-anchor=\"middle\">clamp, torque bolts, done</text></g><g><text x=\"560\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#C0392B\" text-anchor=\"middle\">CRACK / BRITTLE  →  REPLACE</text><rect x=\"450\" y=\"90\" width=\"220\" height=\"70\" rx=\"10\" fill=\"url(#bursts-2-8-bursts-pipe)\" stroke=\"#9AA3AE\"/><rect x=\"450\" y=\"108\" width=\"220\" height=\"34\" fill=\"url(#bursts-2-8-bursts-water)\" opacity=\"0.85\"/><path d=\"M500 92 q12 18 0 36 q-10 16 6 30\" stroke=\"#C0392B\" stroke-width=\"4\" fill=\"none\"/><path d=\"M560 92 q-8 20 4 38 q8 14 -4 28\" stroke=\"#C0392B\" stroke-width=\"4\" fill=\"none\"/><text x=\"560\" y=\"186\" font-size=\"12\" fill=\"#1B3A5C\" text-anchor=\"middle\">Wall strength lost along a line:</text><text x=\"560\" y=\"202\" font-size=\"12\" fill=\"#1B3A5C\" text-anchor=\"middle\">cut out &amp; replace the section</text></g><line x1=\"355\" y1=\"80\" x2=\"355\" y2=\"230\" stroke=\"#E0E6ED\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"40\" y=\"246\" width=\"680\" height=\"66\" rx=\"8\" fill=\"#F0F5F4\" stroke=\"#0E6E6B\"/><text x=\"56\" y=\"270\" font-size=\"12\" font-weight=\"700\" fill=\"#0E6E6B\">Rule of thumb</text><text x=\"56\" y=\"290\" font-size=\"12\" fill=\"#1B3A5C\">A clamp seals a hole; it cannot restore a length of weakened wall. If the failure runs as a line —</text><text x=\"56\" y=\"306\" font-size=\"12\" fill=\"#1B3A5C\">crack, brittle or joint failure — chasing it with clamps wastes time; cut it out and replace.</text>"
          },
          {
            "type": "steps",
            "title": "How the section-replacement family scales with material and size",
            "items": [
              "uPVC, D < 50 mm: cut out the bad piece; cut a new pipe of length + 3D; open 1.5D sockets at both ends; glue the new section in.",
              "uPVC, D ≥ 50 mm: cut out the damaged section; drop in a new section and fasten each end with two couplings.",
              "HDPE, D < 110 mm: cut out and replace with a new section fastened by two straight (compression) couplings.",
              "HDPE, D > 110 mm: cut out, measure and align a new section, then trim, heat and butt-weld the ends with the appropriate technology.",
              "AC (any size): never cut — break the joints to remove the whole length, then re-pipe in uPVC/HDPE with two couplings.",
              "Steel pinhole: patch and weld a same-thickness plate over the hole, then anti-rust coat — or clamp as a faster fix."
            ]
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "The seven golden repair rules all defend the joint: measure with an allowance for expansion, lubricate sealing rings, align couplings true, torque every bolt, grease bolts against corrosion, and restore coatings. A burst rarely returns at the patch — it returns at a sloppy, under-torqued or corroding joint beside it."
          },
          {
            "type": "example",
            "title": "On the trench floor",
            "text": "A crew exposes a 90 mm HDPE main weeping from a single pinhole. Material says HDPE, diameter ≥ 63 mm, failure says pinhole — the matrix points to a clamp: seat an insertion rubber, centralise the clamp over the hole, torque the bolts. No cutting, no fusion kit, water back in under an hour. Had the same pipe shown a circumferential crack, the answer flips to cut-out-and-replace with two straight couplings — a different job entirely from the same length of pipe."
          }
        ],
        "sources": []
      },
      {
        "tier": 3,
        "title": "Deep Dive",
        "minutes": 20,
        "buildsOn": "Core Mechanics",
        "recap": "You already know the GWCL burst-response chain: a rapid response team attempts the first fix, and if they fail, the distribution team mobilises transport, materials and machinery, isolates the main, protects the site, excavates, assesses the failure, then repairs by pipe material using clamps, couplings, section replacement, welding or gluing per Tables 2-1 to 2-5.",
        "teaser": "But WHY does a pipe burst in the first place, and why does GWCL prescribe a different repair for every material? In this dive we go to the physics of the pipe wall, build a single mental model that explains cracks, pinholes, joint blow-outs and circumferential snaps, and turn the SOP tables into a decision engine you can run in your head at the trench edge.",
        "blocks": [
          {
            "type": "lead",
            "text": "A buried water main is a thin steel-or-plastic skin holding back a relentless internal push; a burst is simply the moment the wall can no longer balance the forces pulling it apart."
          },
          {
            "type": "h",
            "text": "First principles: the pipe wall is in a permanent tug-of-war"
          },
          {
            "type": "p",
            "text": "Forget the pipe for a second and think only about forces. Pressurised water pushes outward on every square millimetre of the inside wall, equally in all directions. That outward push tries to split the pipe along its length, like the seam of an over-stuffed sausage. The only thing resisting it is the tensile strength of the wall material wrapped around the circumference. Engineers call the resulting stress in the wall the 'hoop stress', and it is governed by one compact relationship: hoop stress equals pressure multiplied by diameter, divided by twice the wall thickness (sigma = P x D / 2t)."
          },
          {
            "type": "p",
            "text": "Read that formula like a story. Raise the PRESSURE and the wall works harder. Use a bigger DIAMETER and the same pressure produces far more stress, which is exactly why large transmission mains burst more violently than small service pipes. Make the wall THINNER (through corrosion, manufacturing variation, or an aggressive AC pipe slowly softening from the inside) and the stress climbs even though nothing about the water changed. A burst happens the instant hoop stress exceeds what the weakest point of the wall can carry. Every entry in the GWCL repair tables is, at bottom, a way of restoring the wall so it can carry that hoop stress again."
          },
          {
            "type": "p",
            "text": "Two other stresses ride alongside hoop stress. There is a longitudinal (axial) stress that tries to pull the pipe apart end-to-end, worsened by thrust at bends, by thermal contraction, and by ground movement; when it wins, you get the clean 'circumferential failure' the SOP lists for AC pipe (a snap straight across, like breaking a stick of chalk). And there are dynamic surge stresses from water hammer, which momentarily multiply the steady pressure several times over. Hold these three actors in mind and almost every burst becomes predictable rather than mysterious."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "From cause to crack: the chain of every burst",
              "caption": "A burst is never random. Trace any failure back through this chain and you find a force that beat the wall.",
              "steps": [
                {
                  "label": "Driver",
                  "sub": "Pressure, surge, thrust, soil load, temperature, corrosion"
                },
                {
                  "label": "Stress in wall",
                  "sub": "Hoop, longitudinal or surge stress rises"
                },
                {
                  "label": "Weakest point yields",
                  "sub": "Thin spot, old joint, defect, AC softening"
                },
                {
                  "label": "Failure mode",
                  "sub": "Pinhole, crack, joint blow-out, circumferential snap"
                },
                {
                  "label": "GWCL repair",
                  "sub": "Clamp, coupling, replace section, weld, glue"
                }
              ]
            }
          },
          {
            "type": "callout",
            "label": "The analogy that makes it click",
            "text": "Think of a buried main as a bicycle inner tube inside a tight canvas casing. The tube (the water) only ever pushes outward; the casing (the pipe wall) is all that holds it. A slow weeping seep is a pinhole where one thread of the casing has frayed: you patch it with a clamp, the way GWCL clamps a pinhole on steel, HDPE or uPVC. A long split along the casing seam is a crack from hoop stress: a patch won't hold, so you cut out and replace the section. A clean break right around the casing is the tube yanked end-to-end until the wrap snaps: that is the circumferential failure on an AC main, and you remove the whole length. The SOP isn't an arbitrary menu; it matches the cure to how the casing tore."
          },
          {
            "type": "h",
            "text": "The exhaustive enumeration: every force that can break a GWCL main"
          },
          {
            "type": "points",
            "title": "Why mains fail (and which SOP factor or table each maps to)",
            "items": [
              "Sustained over-pressure: steady hoop stress exceeds wall strength, usually downstream of a closed valve or at a low point in the profile. Maps to SOP factor 'function of the affected pipeline in the network'.",
              "Surge / water hammer: a fast valve closure, hydrant slammed shut after flushing, or pump trip sends a pressure wave that briefly multiplies the operating pressure, splitting joints and cracking brittle pipe. This is the hidden cause behind many 'joint failure' entries in Tables 2-1 and 2-2.",
              "External corrosion: soil and groundwater eat the outside of steel and ductile iron, thinning the wall (t shrinks, so hoop stress rises) until a pinhole or crack appears. Directly tied to SOP factor 'subsoil water table' and to the steel patch-and-weld plus anti-rust coating in Table 2-4.",
              "Internal corrosion / surface softening: aggressive water leaches the cement matrix of AC pipe from the inside, the 'surface softening' the SOP names; the wall loses strength even where it still looks intact.",
              "Thrust at bends, tees and dead-ends: unbalanced internal pressure tries to push fittings out of line; without restraint the joint pulls apart. Connects to repair rule 'good alignment of couplings and pipes' and to the longitudinal-stress family.",
              "Ground / soil movement: clay shrink-swell, traffic loading, nearby excavation or settlement bend the pipe and load it in ways it was never designed for, producing circumferential cracks. Maps to SOP excavation caution 'avoid damage to other existing infrastructure'.",
              "Temperature differential: cold backfill water on a warm plastic main, or seasonal swings, drives expansion and contraction; this is precisely why repair rule 1 demands 'allowance for pipe expansion'.",
              "Material ageing and brittleness: uPVC and AC grow brittle with age and UV exposure on exposed sections, leading to the 'brittle failure' explicitly listed in Tables 2-1 and 2-3.",
              "Manufacturing or installation defects: a poorly fused HDPE butt weld, an under-lubricated coupling seal, an under-torqued bolt, or a scored gasket seat creates a built-in weak point. Repair rules 3, 4 and 5 (lubricate seals, align, torque to spec) exist to prevent re-failure here.",
              "Third-party impact: an excavator bucket or directional-drill strike is a sudden mechanical overload; the failure mode depends on material and is repaired per the matching table."
            ]
          },
          {
            "type": "p",
            "text": "Notice the pattern: of the ten drivers, several do their damage slowly by thinning or weakening the wall (corrosion, softening, ageing), while others strike fast by spiking the stress (surge, thrust, impact, temperature, ground movement). The slow drivers decide WHERE the pipe is weakest; the fast drivers decide WHEN it lets go. A pinhole on a corroded steel main is the slow driver winning; a joint blown apart after a hydrant was shut too quickly is the fast driver winning."
          },
          {
            "type": "svg",
            "title": "Hoop stress: why diameter and wall thickness rule the burst",
            "caption": "Internal pressure pushes outward equally; the wall resists in tension. Bigger D or thinner t means more stress for the same pressure.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"bursts-3-10-bursts-water1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><marker id=\"bursts-3-10-bursts-arr1\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"4.5\" orient=\"auto\"><path d=\"M0,0 L9,4.5 L0,9 z\" fill=\"#C0392B\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-family=\"Georgia,serif\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Hoop stress in a pressurised pipe wall</text><g transform=\"translate(210,190)\"><circle cx=\"0\" cy=\"0\" r=\"95\" fill=\"none\" stroke=\"#1B3A5C\" stroke-width=\"10\"/><circle cx=\"0\" cy=\"0\" r=\"78\" fill=\"url(#bursts-3-10-bursts-water1)\"/><g stroke=\"#C0392B\" stroke-width=\"2.5\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"-74\" marker-end=\"url(#bursts-3-10-bursts-arr1)\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"74\" marker-end=\"url(#bursts-3-10-bursts-arr1)\"/><line x1=\"0\" y1=\"0\" x2=\"-74\" y2=\"0\" marker-end=\"url(#bursts-3-10-bursts-arr1)\"/><line x1=\"0\" y1=\"0\" x2=\"74\" y2=\"0\" marker-end=\"url(#bursts-3-10-bursts-arr1)\"/><line x1=\"0\" y1=\"0\" x2=\"52\" y2=\"-52\" marker-end=\"url(#bursts-3-10-bursts-arr1)\"/><line x1=\"0\" y1=\"0\" x2=\"-52\" y2=\"-52\" marker-end=\"url(#bursts-3-10-bursts-arr1)\"/><line x1=\"0\" y1=\"0\" x2=\"52\" y2=\"52\" marker-end=\"url(#bursts-3-10-bursts-arr1)\"/><line x1=\"0\" y1=\"0\" x2=\"-52\" y2=\"52\" marker-end=\"url(#bursts-3-10-bursts-arr1)\"/></g><text x=\"0\" y=\"4\" font-family=\"Arial\" font-size=\"12\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">P pushes out</text><path d=\"M -95 -30 A 95 95 0 0 1 -95 30\" fill=\"none\" stroke=\"#2C7A4B\" stroke-width=\"5\"/><text x=\"-150\" y=\"4\" font-family=\"Arial\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\" text-anchor=\"middle\">wall holds</text><text x=\"-150\" y=\"22\" font-family=\"Arial\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\" text-anchor=\"middle\">in tension</text></g><g transform=\"translate(470,70)\"><rect x=\"0\" y=\"0\" width=\"262\" height=\"232\" rx=\"10\" fill=\"#fff\" stroke=\"#E0E6ED\"/><text x=\"131\" y=\"30\" font-family=\"Arial\" font-size=\"14\" font-weight=\"700\" fill=\"#1B3A5C\" text-anchor=\"middle\">sigma = P x D / 2t</text><text x=\"20\" y=\"66\" font-family=\"Arial\" font-size=\"13\" fill=\"#1B3A5C\">P up  → stress up</text><text x=\"20\" y=\"96\" font-family=\"Arial\" font-size=\"13\" fill=\"#1B3A5C\">D up  → stress up (big mains)</text><text x=\"20\" y=\"126\" font-family=\"Arial\" font-size=\"13\" fill=\"#C0392B\">t down → stress up (corrosion)</text><text x=\"20\" y=\"166\" font-family=\"Arial\" font-size=\"12\" fill=\"#9AA3AE\">Burst when sigma exceeds the</text><text x=\"20\" y=\"184\" font-family=\"Arial\" font-size=\"12\" fill=\"#9AA3AE\">strength of the weakest spot.</text><text x=\"20\" y=\"214\" font-family=\"Arial\" font-size=\"12\" fill=\"#0E6E6B\">Surge briefly spikes P many times.</text></g>"
          },
          {
            "type": "svg",
            "title": "Four failure modes, four GWCL repairs",
            "caption": "The geometry of the tear tells you the fix: dot to clamp, slit to replace, ring to remove the length, defective joint to re-couple.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"bursts-3-11-bursts-pipe2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cfd6de\"/><stop offset=\"1\" stop-color=\"#9AA3AE\"/></linearGradient></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"32\" font-family=\"Georgia,serif\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Read the tear, choose the cure</text><g transform=\"translate(30,60)\"><rect x=\"0\" y=\"20\" width=\"150\" height=\"46\" rx=\"6\" fill=\"url(#bursts-3-11-bursts-pipe2)\" stroke=\"#7d8794\"/><circle cx=\"75\" cy=\"43\" r=\"4\" fill=\"#C0392B\"/><text x=\"75\" y=\"12\" font-family=\"Arial\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\" text-anchor=\"middle\">Pinhole</text><rect x=\"58\" y=\"30\" width=\"34\" height=\"26\" rx=\"4\" fill=\"none\" stroke=\"#2C7A4B\" stroke-width=\"3\"/><text x=\"75\" y=\"94\" font-family=\"Arial\" font-size=\"12\" fill=\"#2C7A4B\" text-anchor=\"middle\">→ Clamp</text></g><g transform=\"translate(220,60)\"><rect x=\"0\" y=\"20\" width=\"150\" height=\"46\" rx=\"6\" fill=\"url(#bursts-3-11-bursts-pipe2)\" stroke=\"#7d8794\"/><path d=\"M40 43 L110 43\" stroke=\"#C0392B\" stroke-width=\"3\"/><text x=\"75\" y=\"12\" font-family=\"Arial\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\" text-anchor=\"middle\">Crack / split</text><text x=\"75\" y=\"94\" font-family=\"Arial\" font-size=\"12\" fill=\"#2C7A4B\" text-anchor=\"middle\">→ Replace section</text></g><g transform=\"translate(410,60)\"><rect x=\"0\" y=\"20\" width=\"150\" height=\"46\" rx=\"6\" fill=\"url(#bursts-3-11-bursts-pipe2)\" stroke=\"#7d8794\"/><path d=\"M75 18 L75 68\" stroke=\"#C0392B\" stroke-width=\"4\"/><text x=\"75\" y=\"12\" font-family=\"Arial\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\" text-anchor=\"middle\">Circumferential</text><text x=\"75\" y=\"94\" font-family=\"Arial\" font-size=\"12\" fill=\"#2C7A4B\" text-anchor=\"middle\">→ Remove whole length</text></g><g transform=\"translate(600,60)\"><rect x=\"0\" y=\"20\" width=\"130\" height=\"46\" rx=\"6\" fill=\"url(#bursts-3-11-bursts-pipe2)\" stroke=\"#7d8794\"/><rect x=\"58\" y=\"16\" width=\"14\" height=\"54\" fill=\"#C0392B\" opacity=\"0.55\"/><text x=\"65\" y=\"12\" font-family=\"Arial\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\" text-anchor=\"middle\">Defective joint</text><text x=\"65\" y=\"94\" font-family=\"Arial\" font-size=\"12\" fill=\"#2C7A4B\" text-anchor=\"middle\">→ Re-couple</text></g><g transform=\"translate(30,190)\"><rect x=\"0\" y=\"0\" width=\"700\" height=\"118\" rx=\"10\" fill=\"#fff\" stroke=\"#E0E6ED\"/><text x=\"18\" y=\"28\" font-family=\"Arial\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\">Material then sets the method:</text><text x=\"18\" y=\"54\" font-family=\"Arial\" font-size=\"12.5\" fill=\"#1B3A5C\">uPVC: glue sockets (small D), couplings (large D) • HDPE: butt-weld &gt;110mm, couple ≤110mm</text><text x=\"18\" y=\"78\" font-family=\"Arial\" font-size=\"12.5\" fill=\"#1B3A5C\">AC: never cut, break joints, replace with uPVC/HDPE + 2 couplings • Steel: patch-plate, weld, anti-rust</text><text x=\"18\" y=\"102\" font-family=\"Arial\" font-size=\"12.5\" fill=\"#0E6E6B\">uPVC↔HDPE: faucet sockets + male adaptors, maxifit/flange/stub-end by diameter band</text></g>"
          },
          {
            "type": "h",
            "text": "The decision matrix: material x failure mode to GWCL method"
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "GWCL repair decision matrix (Tables 2-1 to 2-5 distilled)",
              "caption": "Run two questions at the trench: what material, and what is the failure mode? The cell gives the SOP-faithful method.",
              "columns": [
                {
                  "head": "uPVC",
                  "items": [
                    "Pinhole -> clamp (insertion rubber if needed, centralise, torque)",
                    "Crack/brittle/joint failure -> replace section: D>=50mm two couplings; D<50mm cut new pipe length+3D, open 1.5D sockets, glue",
                    "Defective coupling -> loosen, remove, replace with appropriate coupling"
                  ]
                },
                {
                  "head": "HDPE",
                  "items": [
                    "Pinhole -> clamp (D>=63mm)",
                    "Crack/brittle/joint failure -> replace: D<110mm two straight couplings; D>110mm trim, heat and butt-weld; D<=63mm two compression joints",
                    "Defective coupling -> loosen, remove, replace"
                  ]
                },
                {
                  "head": "AC (asbestos cement)",
                  "items": [
                    "Crack / surface softening -> clamp over crack path, centralise, torque",
                    "Circumferential failure / pinhole -> NEVER cut; break joints, remove whole length, replace with uPVC/HDPE + 2 couplings",
                    "Defective joint -> replace joint with appropriate coupling"
                  ]
                },
                {
                  "head": "Steel",
                  "items": [
                    "Pinhole -> clamp (insertion rubber, centralise, torque)",
                    "Hole / patch -> cut steel plate of same thickness, weld around edges, coat with anti-rust paint",
                    "Always restore coatings on exposed pipe"
                  ]
                }
              ]
            }
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "Two SOP rules are non-negotiable because they violate the physics if ignored. Rule: cutting AC pipe should be avoided. AC sheds dangerous asbestos fibres when cut and is too brittle to re-machine, so GWCL says break the joints and pull the whole length, then substitute modern uPVC/HDPE. Rule: ductile materials get repaired by their own logic. HDPE is heat-fused above 110mm because a welded joint restores the full wall; uPVC is solvent-glued at small sizes because the cement chemically welds the socket. Match the method to the material's nature, not your convenience."
          },
          {
            "type": "h",
            "text": "What African utilities actually achieve — the numbers"
          },
          {
            "type": "p",
            "text": "Deep research across utility case studies puts hard numbers on everything above. Sub-Saharan utilities typically lose 40–60% of system input as non-revenue water — and the documented wins all come from pressure management, DMAs and faster repair loops."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Three documented NRW wins",
              "caption": "Real interventions, real numbers — all reachable with the tools in this section.",
              "columns": [
                {
                  "head": "Bulawayo (PRV + DMA)",
                  "items": [
                    "PRV at DMA inlet",
                    "Night pressure 65 m → below 35 m",
                    "Minimum night flow 13.8 → 10.3 L/s",
                    "NRW down 5 points; ~110,000 m³/yr saved"
                  ]
                },
                {
                  "head": "Kigali (smart meters)",
                  "items": [
                    "500 ultrasonic LoRaWAN meters",
                    "Real-time continuous-flow alarms",
                    "NRW 42.7% → 32.9% in 6 months",
                    "Repair time 10 → 3.6 days; billing +18%"
                  ]
                },
                {
                  "head": "Nairobi (programme)",
                  "items": [
                    "Strategic NRW plan 40% → 16% target",
                    "KShs 3.2 bn invested",
                    "KShs 2.8 bn projected net revenue gain",
                    "Active leakage control + audits"
                  ]
                }
              ]
            }
          },
          {
            "type": "callout",
            "label": "The intermittent-supply trap",
            "text": "Rationing water to 'reduce losses' backfires: cyclic draining and refilling hammers joints into early failure, zero-pressure periods suck contamination into the main (fecal indicators measured up to 45× higher than continuous supply), and NRW figures look deceptively good only because leaks pause when the system is off. Track losses on a when-pressurised basis (Tavg) or the numbers lie."
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario: a 200mm AC main snaps under a Kumasi road",
            "text": "At 06:10 a circumferential break is reported on a 200mm AC transmission main feeding a high-lift zone; water is surfacing through asphalt on a busy road. The rapid response team cannot fix it, so the distribution team mobilises. Walk the SOP: (1) Mobilise transport, materials, machinery and locate the defective section using maps and in-house expertise. (2) Because this is a CRITICAL main, inform regional management and, because repair will clearly exceed 24 hours given the road and depth, arrange an alternative supply (tankers) to the affected zone and notify Production at the relevant Headworks/booster so they can adjust output. (3) Collaborate with Communications to notify customers, the road agency and the MMDA, stating interruption time, a simple reason, estimated restoration time, a district contact, and conservation advice. (4) On site: secure with barriers, signs and traffic diversion per the Health and Safety Manual; select excavation tools for the depth and the high subsoil water table; create a workspace with a sump and a running drainage pump discharging to a free outlet. (5) Detailed assessment confirms a clean circumferential failure. Apply Table 2-3: do NOT cut the AC; break the joints to free the entire pipe length and replace it with a new uPVC or HDPE length closed at both ends with two couplings. (6) Follow the general rules: measure and allow for expansion, lubricate the coupling seal rings, align well, torque every bolt, grease the nuts against corrosion, and restore coatings. Backfill, recharge slowly to avoid a surge, and flush before restoring supply."
          },
          {
            "type": "exercise",
            "prompt": "A 90mm HDPE distribution main has a single weeping pinhole; pressure is normal and the pipe is otherwise sound. A junior technician proposes cutting out a section and butt-welding in a new piece. Per GWCL practice, is this correct, and what should be done instead and why?",
            "answer": "It is not the right call. Table 2-2 reserves butt-welding for HDPE replacement at D>110mm, and section replacement is for cracks, brittle failure or joint failure, not a sound pipe with a single pinhole. The correct fix for a pinhole on HDPE of D>=63mm is to clamp it: place insertion rubber if needed, centre a clamp over the opening and tighten the bolts to the required torque. This is faster, needs no fusion equipment or full isolation length, and restores the wall locally. Cutting and welding here is over-repair: it lengthens the outage, adds joints (each a future weak point), and wastes pipe. Match the method to the failure mode and diameter, exactly as the matrix prescribes."
          }
        ],
        "sources": [
          {
            "title": "AWWA Manual M51, Air-Release, Air/Vacuum, and Combination Air Valves (American Water Works Association) — water hammer effects, surge protection, air valve siting and sizing"
          },
          {
            "title": "AWWA Manual M41, Ductile-Iron Pipe and Fittings, 3rd ed. (American Water Works Association) — wall stress, thrust forces and restraint, installation, flushing, testing, disinfection"
          },
          {
            "title": "ANSI/AWWA C600, Installation of Ductile-Iron Mains and Their Appurtenances (American Water Works Association) — joint assembly, bedding and field installation practice"
          },
          {
            "title": "G. L. Morris, Principal Causes and Remedies of Water Main Breaks, Journal AWWA (1967) — corrosion, soil movement, surge, temperature and defects as failure drivers"
          },
          {
            "title": "IWA Water Loss Task Force, International Standard Water Balance and the Infrastructure Leakage Index (ILI), International Water Association — real vs apparent losses, UARL/CARL, NRW"
          },
          {
            "title": "NotebookLM Deep Research synthesis — 29 imported sources",
            "note": "full Q&A in assets/gwcl-sop/research-notes.md"
          }
        ]
      },
      {
        "tier": 4,
        "title": "Connections & Mastery",
        "minutes": 10,
        "buildsOn": "Deep Dive",
        "recap": "You can now reason from hoop, longitudinal and surge stress to a failure mode, read the geometry of a tear, and run the material-by-failure decision matrix that distils GWCL Tables 2-1 to 2-5 into a method you can choose at the trench.",
        "teaser": "Bursts do not live alone. The same physics and the same SOP discipline thread through every other distribution activity GWCL performs. Here we wire bursts into the whole network, hand you a pocket cheat-sheet, and test whether you can move between sections without dropping a stitch.",
        "blocks": [
          {
            "type": "lead",
            "text": "Mastery is seeing that a burst repair is one bead on a single string that runs from laying the pipe to metering the water that finally reaches the customer."
          },
          {
            "type": "h",
            "text": "How bursts connect to every other SOP section"
          },
          {
            "type": "points",
            "title": "The network is one system — bursts touch all of it",
            "items": [
              "Pipe Laying & Jointing: most bursts are born here. Correct bedding, expansion allowance, lubricated seals, alignment and bolt torque (the same general rules in the burst SOP) are what stop tomorrow's failure. A burst repair is a mini pipe-laying job performed under pressure of time.",
              "Pressure Testing: after any burst repair you re-pressurise; the principles of hydrostatic testing tell you to recharge slowly, bleed air, and verify the repair holds before restoring supply — and a failed test points straight back to alignment or torque.",
              "Disinfection: an opened, dewatered main is contaminated. Before the repaired section returns to service it should be disinfected (chlorination per AWWA C651 practice), because a burst is also a contamination-ingress event, not just a leak.",
              "Flushing: the burst SOP's customer advice already mentions flushing; after repair you flush to clear soil, debris and chlorine residual, protecting water quality and customer trust.",
              "Valves & Hydrants: isolation depends on knowing and exercising the right valves; slamming a hydrant or valve shut too fast is itself a surge cause of future bursts. Good valve discipline both enables the repair and prevents the next one.",
              "Metering: bursts and leakage are the physical face of Non-Revenue Water. Accurate metering and the IWA water balance quantify how much real loss bursts cause, justifying proactive renewal of fragile AC and corroded steel mains.",
              "New Service Connections: every new tapping is a new potential leak point and a new joint under hoop stress; the same clamp/coupling/torque discipline applies, and poorly made connections become tomorrow's pinholes."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "hierarchy",
              "title": "Bursts at the centre of the distribution lifecycle",
              "caption": "Every neighbouring SOP section either prevents a burst, enables its repair, or restores safe supply afterwards.",
              "root": {
                "label": "Burst & Leak Response"
              },
              "children": [
                {
                  "label": "Pipe Laying",
                  "sub": "prevents (bedding, torque)"
                },
                {
                  "label": "Pressure Testing",
                  "sub": "verifies the repair"
                },
                {
                  "label": "Disinfection",
                  "sub": "decontaminates opened main"
                },
                {
                  "label": "Flushing",
                  "sub": "clears debris & chlorine"
                },
                {
                  "label": "Valves & Hydrants",
                  "sub": "isolate; avoid surge"
                },
                {
                  "label": "Metering / NRW",
                  "sub": "quantifies the loss"
                },
                {
                  "label": "New Connections",
                  "sub": "new joints, same rules"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Pocket cheat-sheet: burst response at the trench"
          },
          {
            "type": "steps",
            "title": "Run this order, every time",
            "items": [
              "ASSESS & ISOLATE: locate the defect (maps, expertise, leak-detection tech); isolate the main with the correct valves, closing slowly to avoid surge.",
              "PROTECT: barriers, signs, traffic diversion per the GWCL Health & Safety Manual.",
              "NOTIFY (if it escalates): regional management for critical mains; Production at Headworks/boosters for major pipelines; Communications to alert customers, telecoms, road agency and MMDA with time, reason, ETA, contact and conservation advice. Arrange tanker supply if the outage will exceed 24 hours.",
              "EXCAVATE: tools to suit depth, size and water table; protect other utilities; build a workspace with a sump and a running dewatering pump discharging to a free outlet.",
              "DIAGNOSE: identify material (uPVC / HDPE / AC / steel) and failure mode (pinhole / crack / circumferential / defective joint/coupling).",
              "REPAIR by the matrix: pinhole -> clamp; crack/brittle -> replace section (glue small uPVC, butt-weld HDPE >110mm, never cut AC); circumferential AC -> break joints, remove length, replace with uPVC/HDPE + 2 couplings; steel hole -> weld patch plate, anti-rust coat; defective coupling -> replace.",
              "FINISH RIGHT: measure with expansion allowance, lubricate seal rings, align, torque all bolts, grease nuts, restore coatings.",
              "RESTORE SAFELY: recharge slowly, bleed air, pressure-test the repair, disinfect and flush, then return to supply and confirm with customers."
            ]
          },
          {
            "type": "callout",
            "label": "Material memory hook",
            "text": "GUSS-W: Glue uPVC (small), Use couplings on uPVC/HDPE by size, Solvent-weld vs heat-Weld is the plastic split (uPVC glues, HDPE heat-fuses above 110mm), Steel gets a Welded patch + anti-rust, and AC you never saw — break joints and swap to plastic. Five words, four materials, zero wrong cuts."
          },
          {
            "type": "exercise",
            "prompt": "A repaired 150mm steel main passes its pressure test. A technician wants to return it to supply immediately to cut the outage. What two SOP-connected steps come first, and why do they matter to the customer?",
            "answer": "Disinfection then flushing. The main was opened, dewatered and entered by tools and groundwater, so it is a contamination-ingress point; it must be chlorinated (per AWWA C651 disinfection practice) before service. Then it must be flushed to remove soil, debris and excess chlorine and to confirm clear water at the tap. Skipping these protects no one — passing the pressure test only proves the repair is watertight, not that the water is safe. The burst SOP's own customer advice on flushing reflects this: water quality, not just water tightness, is the deliverable.",
            "answer_note": ""
          },
          {
            "type": "exercise",
            "prompt": "Your district's Non-Revenue Water is climbing and most bursts cluster on two old AC transmission mains. Using the burst-physics and the IWA water-balance link, build the one-paragraph case to management for proactive replacement rather than continued patching.",
            "answer": "AC pipe fails by surface softening and brittle circumferential snaps; as the cement matrix degrades, wall strength falls and the same operating pressure produces failures we cannot prevent by clamping, only by removing whole lengths (Table 2-3). Each event is real loss in the IWA water balance, driving Non-Revenue Water and lost revenue, plus repeated tanker costs, road reinstatement, traffic disruption and contamination risk while the main sits open. Because AC cannot be cut and must be wholly replaced with uPVC/HDPE anyway, every patch is temporary spend toward an inevitable replacement. Programmed replacement of the two worst mains converts unpredictable emergency cost and water loss into a planned capital project, lowers burst frequency (and thus the Unavoidable Annual Real Losses benchmark), and protects supply reliability to the high-lift zone they feed. The water balance gives the number; the physics gives the certainty."
          },
          {
            "type": "callout",
            "label": "Mastery check",
            "text": "You have mastered this section when, given only two facts at a trench — the pipe material and the shape of the tear — you can name the GWCL method, the general finishing rules, and the downstream steps (test, disinfect, flush) without opening the manual; and when you can explain to a non-engineer why an AC main is never cut, why a hydrant must close slowly, and why a burst is a Non-Revenue-Water problem as much as a repair problem. If you can do all three from memory, you are ready to lead the response, not just join it."
          }
        ],
        "sources": []
      }
    ]
  },
  {
    "id": "pipelaying",
    "name": "Pipe Laying & Excavation",
    "summary": "Ground prep, excavation, handling, jointing, anchoring and reinstatement for new mains.",
    "cards": [
      {
        "q": "Before any excavation begins, what three things must be settled?",
        "a": "(1) Advance notice to and permits from affected agencies (DUR, GHA, ECG, telecoms); (2) the design is complete and hydraulically modelled (drawing, demand, flows, pressures at the take-off point); (3) ALL pipes, valves, fittings, tools and equipment are on-hand — no trench is opened until everything needed to finish that section is on site."
      },
      {
        "q": "Why must a trench never stay open more than two days ahead of pipe-laying?",
        "a": "To avoid trench cave-ins (collapse of the walls) and the cost of re-excavating. Open trenches also collect water, attract traffic hazards, and degrade the bedding."
      },
      {
        "q": "What is the GWCL minimum cover over a buried main?",
        "a": "A minimum of 1 m clearance from the pipe surface (crown) to ground level. Cover protects the pipe from traffic loads, frost/heat and accidental strikes, and is read off the 'Trench Excavation Detail' by pipe size and location."
      },
      {
        "q": "State the GWCL sand-bedding spec for NORMAL ground versus ROCKY ground.",
        "a": "Normal ground: 100 mm sand bed below the pipe + 300 mm cover of sand over it. Rocky ground: 300 mm sand bed below + 300 mm cover. The thicker bed in rock cushions the pipe from point loads on hard, irregular surfaces."
      },
      {
        "q": "How thick may each bedding layer be when compacting, and why limit it?",
        "a": "Layers must not exceed 100 mm thick. Thin lifts let a roller/tamper transmit compaction energy all the way through, giving a uniform, fully-supported bed true to grade — thick lifts leave loose, uncompacted zones that let the pipe settle."
      },
      {
        "q": "What is the GWCL rule on minimum trench width relative to pipe diameter?",
        "a": "Width shall not be less than the pipe diameter + 0.4 m (i.e. ~200 mm working space each side) to allow proper side-fill compaction. It is widened further on curved alignments to accommodate permissible joint deflection."
      },
      {
        "q": "Which way does the bell (socket) end of each pipe point, and why?",
        "a": "The bell end points toward the direction of work, because during installation the spigot of the next pipe enters the bell of the already-laid section. The pipe is also laid on the side of the trench OPPOSITE the spoil/equipment."
      },
      {
        "q": "Name three things the trench bottom must be free of before bedding.",
        "a": "Humps, abrupt changes of direction, hard objects, large/sharp stones, and tree roots. Any of these create a point load that can crack the pipe or leave it unsupported (a 'hard spot')."
      },
      {
        "q": "Why must water be kept out of the trench during pipe-laying?",
        "a": "To avoid contamination of the new pipeline (the inside must stay clean and chlorine-ready for commissioning), and to keep the bedding from washing out or losing compaction. Pipe interiors, gaskets and fittings are kept as clean as possible throughout."
      },
      {
        "q": "Can asphalt and concrete debris from breaking the pavement be reused as backfill?",
        "a": "No. All asphalt and concrete debris shall NOT be used as backfill — it contains sharp, angular fragments that damage the pipe and cannot be compacted to a uniform support. It is removed; only approved bedding/backfill material is placed."
      },
      {
        "q": "What is a thrust block and where is it needed?",
        "a": "A concrete block cast between a fitting and undisturbed trench wall that absorbs the unbalanced thrust force generated by internal water pressure at every bend, tee, reducer, valve and dead-end. Without it, pressure can push the fitting and pull the joint apart."
      },
      {
        "q": "What ROW/alignment rules govern where a GWCL pipeline trench runs?",
        "a": "Always at the designated Right of Way per the Road Reservation Management Manual; or between the existing drainage and the fence-wall line; or near and adjacent to the fence-wall line. Trenches are open-cut, straight, with vertical sides centred on the pipe centre line (set out and pegged first)."
      }
    ],
    "digests": [
      {
        "tier": 1,
        "title": "The Gist",
        "minutes": 2,
        "buildsOn": "",
        "recap": "",
        "teaser": "A new main is only as good as the ground it sits in and the way it was put together. Here is the whole job in one breath.",
        "blocks": [
          {
            "type": "lead",
            "text": "Laying a water main is not 'digging a hole and dropping a pipe' — it is building a precise, supported cradle in the ground so the pipe is held true, kept clean, and locked against the push of its own pressure for the next fifty years."
          },
          {
            "type": "points",
            "title": "What to carry away",
            "items": [
              "Design and supply come FIRST. The network is drawn, the demand and pressures hydraulically modelled, agencies notified, permits in hand, and every pipe, valve and fitting on-site — no trench opens until the section can be finished.",
              "The trench is engineered, not just dug: open-cut, straight, vertical sides on the pipe centre line, at the Right of Way, with a minimum of 1 m cover, never left open more than two days, and never holding water.",
              "The pipe rides on a sand cradle: 100 mm bed + 300 mm cover in normal ground; 300 mm bed + 300 mm cover in rock; compacted in 100 mm layers; debris and sharp stones banned from the bed and backfill.",
              "Pipes are babied from truck to trench: never dragged, lifted with slings (not chains/hooks), bell end facing the work, laid opposite the spoil, kept clean, and lowered with lifting gear for large diameters.",
              "Joints are push-on bell-and-spigot; bends, tees and dead-ends are anchored with thrust blocks so internal pressure cannot pull the line apart.",
              "Mains laid with community help are taken over, owned, operated and maintained by GWCL immediately after construction — so build it to GWCL's own standard from day one."
            ]
          }
        ],
        "sources": []
      },
      {
        "tier": 2,
        "title": "Core Mechanics",
        "minutes": 9,
        "buildsOn": "The Gist",
        "recap": "You now know the shape of the job: design and supply first, an engineered trench, a sand cradle, gentle handling, push-on joints and thrust blocks. Now we walk the sequence and the physics underneath it.",
        "teaser": "Why 100 mm of sand, why 1 m of cover, why the bell faces forward, and why a bend tries to tear itself out of the ground — the mechanics behind every rule.",
        "blocks": [
          {
            "type": "lead",
            "text": "Every rule in the SOP exists to defeat one of four enemies: a collapsing trench, a point load that cracks the pipe, dirty water that fails the bacteriological test, or an unbalanced pressure force that rips a joint open."
          },
          {
            "type": "h",
            "text": "First principles: the pipe is a beam carried by the soil, not by itself"
          },
          {
            "type": "p",
            "text": "A buried pipe does not span from joint to joint like a bridge — it leans on the ground beneath it along its whole length. If that support is uniform, the load of the earth and the traffic above is shared evenly and the pipe wall is barely stressed. But leave one hard stone, one tree root or one hump under it, and that single point carries everything: the pipe is now a beam bridging over a fulcrum, and the wall cracks there first. This is the entire reason for the sand cradle and the 'free from hard objects, large/sharp stones and tree roots' rule."
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "Bedding is not packaging — it is structure. The sand bed converts hundreds of sharp point-contacts into one smooth, distributed support. That is why it is compacted in thin 100 mm layers true to grade, and why rocky ground needs a thicker 300 mm bed: more cushion to bury the hard, irregular rock surface under the pipe."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "The pipe-laying sequence, start to finish",
              "caption": "Each stage gates the next — you cannot skip forward without re-doing work.",
              "steps": [
                {
                  "label": "Design & model",
                  "sub": "Drawing, demand, flows & pressures at take-off; hydraulically modelled"
                },
                {
                  "label": "Notify & permit",
                  "sub": "DUR, GHA, ECG, telecoms; excavation permits obtained"
                },
                {
                  "label": "Mobilise materials",
                  "sub": "ALL pipes, valves, fittings, tools on-site before any digging"
                },
                {
                  "label": "Set out & cut surface",
                  "sub": "Peg the route; concrete-cut/jackhammer pavement; remove debris"
                },
                {
                  "label": "Excavate trench",
                  "sub": "Open-cut, straight, vertical sides; max 2 days ahead; keep water out"
                },
                {
                  "label": "Lay sand bed",
                  "sub": "100 mm normal / 300 mm rock; compact in 100 mm layers to grade"
                },
                {
                  "label": "Lay & joint pipe",
                  "sub": "Bell to the work; lower with slings; push spigot home; check deflection"
                },
                {
                  "label": "Anchor & test",
                  "sub": "Thrust blocks at bends/tees/ends; pressure & disinfection test"
                },
                {
                  "label": "Backfill & reinstate",
                  "sub": "300 mm sand cover, then approved backfill; restore surface"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Building the cradle: bed, cover and width"
          },
          {
            "type": "steps",
            "title": "How the sand cradle is built",
            "items": [
              "Trim the trench bottom uniform and true to grade — no humps, no abrupt changes of direction, no hard objects, sharp stones or roots.",
              "Spread free-draining sand across the FULL width of the trench: 100 mm thick on normal ground, 300 mm thick on rocky ground.",
              "Compact the bed thoroughly in layers not exceeding 100 mm so the energy reaches the bottom and the bed is uniform and true to gradient.",
              "Lay the pipe on the finished bed; ensure it makes continuous contact along its barrel (not bridging on its sockets).",
              "After jointing and testing, place 300 mm of sand cover over the crown before any general backfill goes in.",
              "Keep total cover to a minimum of 1 m from pipe surface to ground level so traffic and surface loads never reach the pipe directly."
            ]
          },
          {
            "type": "svg",
            "title": "GWCL trench cross-section (normal ground)",
            "caption": "The pipe sits in a compacted sand cradle, wrapped in sand cover, under 1 m of protective backfill. Width = pipe diameter + 0.4 m for side-fill compaction.",
            "viewBox": "0 0 760 360",
            "body": "<defs><linearGradient id=\"pipelaying-2-7-pipelaying-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><linearGradient id=\"pipelaying-2-7-pipelaying-soil\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#EFE7D8\"/><stop offset=\"1\" stop-color=\"#D9CBB0\"/></linearGradient><pattern id=\"pipelaying-2-7-pipelaying-sand\" width=\"8\" height=\"8\" patternUnits=\"userSpaceOnUse\"><rect width=\"8\" height=\"8\" fill=\"#F4E3B8\"/><circle cx=\"2\" cy=\"2\" r=\"0.8\" fill=\"#C9A85C\"/><circle cx=\"6\" cy=\"5\" r=\"0.8\" fill=\"#C9A85C\"/></pattern></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"348\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">TRENCH CROSS-SECTION — NORMAL GROUND</text><rect x=\"210\" y=\"54\" width=\"360\" height=\"40\" fill=\"url(#pipelaying-2-7-pipelaying-soil)\" stroke=\"#C9B896\"/><rect x=\"210\" y=\"54\" width=\"360\" height=\"8\" fill=\"#6B6B6B\"/><text x=\"246\" y=\"80\" font-size=\"12\" fill=\"#5A4A2A\">Reinstated surface + approved backfill</text><rect x=\"248\" y=\"94\" width=\"284\" height=\"96\" fill=\"url(#pipelaying-2-7-pipelaying-soil)\" stroke=\"#C9B896\"/><line x1=\"600\" y1=\"62\" x2=\"600\" y2=\"248\" stroke=\"#1B3A5C\" stroke-width=\"1.5\"/><line x1=\"594\" y1=\"62\" x2=\"606\" y2=\"62\" stroke=\"#1B3A5C\" stroke-width=\"1.5\"/><line x1=\"594\" y1=\"248\" x2=\"606\" y2=\"248\" stroke=\"#1B3A5C\" stroke-width=\"1.5\"/><text x=\"612\" y=\"150\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\">Cover</text><text x=\"612\" y=\"168\" font-size=\"12\" fill=\"#1B3A5C\">min 1 m</text><rect x=\"248\" y=\"190\" width=\"284\" height=\"54\" fill=\"url(#pipelaying-2-7-pipelaying-sand)\" stroke=\"#C9A85C\"/><text x=\"300\" y=\"212\" font-size=\"12\" fill=\"#7A5A1A\">Sand cover 300 mm</text><circle cx=\"390\" cy=\"262\" r=\"34\" fill=\"url(#pipelaying-2-7-pipelaying-water)\" stroke=\"#0E3A55\" stroke-width=\"3\"/><text x=\"371\" y=\"267\" font-size=\"12\" font-weight=\"700\" fill=\"#FFFFFF\">PIPE</text><rect x=\"248\" y=\"244\" width=\"284\" height=\"52\" fill=\"url(#pipelaying-2-7-pipelaying-sand)\" stroke=\"#C9A85C\"/><path d=\"M248 244 H356 A34 34 0 0 0 424 244 H532 V296 H248 Z\" fill=\"url(#pipelaying-2-7-pipelaying-sand)\" stroke=\"#C9A85C\"/><rect x=\"248\" y=\"296\" width=\"284\" height=\"26\" fill=\"url(#pipelaying-2-7-pipelaying-sand)\" stroke=\"#C9A85C\"/><text x=\"300\" y=\"313\" font-size=\"12\" fill=\"#7A5A1A\">Sand bed 100 mm (compacted in ≤100 mm layers)</text><line x1=\"248\" y1=\"334\" x2=\"532\" y2=\"334\" stroke=\"#1B3A5C\" stroke-width=\"1.5\"/><line x1=\"248\" y1=\"328\" x2=\"248\" y2=\"340\" stroke=\"#1B3A5C\" stroke-width=\"1.5\"/><line x1=\"532\" y1=\"328\" x2=\"532\" y2=\"340\" stroke=\"#1B3A5C\" stroke-width=\"1.5\"/><text x=\"300\" y=\"350\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">Width = pipe diameter + 0.4 m</text><line x1=\"248\" y1=\"94\" x2=\"248\" y2=\"322\" stroke=\"#9AA3AE\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><line x1=\"532\" y1=\"94\" x2=\"532\" y2=\"322\" stroke=\"#9AA3AE\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"40\" y=\"210\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">Vertical sides,</text><text x=\"40\" y=\"228\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">centred on</text><text x=\"40\" y=\"246\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">pipe centre line</text>"
          },
          {
            "type": "h",
            "text": "Handling: why the pipe is never dragged and the bell faces forward"
          },
          {
            "type": "points",
            "title": "The handling discipline",
            "items": [
              "Never drag a pipe along the ground or road — scoring the wall or coating creates a corrosion/weak point that fails years later.",
              "Lift with webbing slings or ropes; avoid hooks, chains and metal devices that gouge the pipe or damage the socket.",
              "Lay the pipe on the side OPPOSITE the spoil and equipment, so material does not roll into the trench onto fresh bedding or the open pipe end.",
              "Point the bell (socket) end toward the direction of work: the spigot of the next pipe slides into it, so jointing always advances forward into the finished bell.",
              "Keep pipe interiors, gaskets and fittings clean and capped — contamination here is what fails the disinfection test at commissioning.",
              "Secure pipes against rolling into the trench and keep them clear of traffic and heavy plant until the moment of lowering."
            ]
          },
          {
            "type": "h",
            "text": "The hidden force: why bends try to tear themselves out of the ground"
          },
          {
            "type": "p",
            "text": "A straight pipe full of pressurised water is in balance — the push on the water at one section equals the push at the next, and nothing moves. But the instant the line changes direction (a bend), branches (a tee), shrinks (a reducer) or stops (a dead-end or closed valve), the pressure forces no longer cancel. There is a net unbalanced thrust pointing outward along the bisector of the bend, and it is large: at a 90° bend on a 300 mm main at typical pressure it can run into several tonnes. Nothing in a push-on joint resists that — so we cast a concrete thrust block between the fitting and the solid, undisturbed trench wall to carry the force into the earth."
          },
          {
            "type": "svg",
            "title": "Why a bend needs a thrust block",
            "caption": "Internal pressure produces a net outward thrust at every change of direction; the concrete block delivers that force into undisturbed soil so the joint cannot pull apart.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"pipelaying-2-12-pipelaying-w2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><marker id=\"pipelaying-2-12-pipelaying-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M0 0 L10 5 L0 10 z\" fill=\"#C0392B\"/></marker><marker id=\"pipelaying-2-12-pipelaying-arrb\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M0 0 L10 5 L0 10 z\" fill=\"#2980B9\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">THRUST AT A 90° BEND</text><rect x=\"24\" y=\"250\" width=\"712\" height=\"70\" fill=\"#E7DCC4\" stroke=\"#C9B896\"/><text x=\"36\" y=\"308\" font-size=\"12\" fill=\"#7A6A3A\">Undisturbed soil</text><path d=\"M60 120 H300 V300\" fill=\"none\" stroke=\"url(#pipelaying-2-12-pipelaying-w2)\" stroke-width=\"30\" stroke-linejoin=\"round\"/><path d=\"M60 120 H300 V300\" fill=\"none\" stroke=\"#0E3A55\" stroke-width=\"31\" stroke-linejoin=\"round\" opacity=\"0.18\"/><text x=\"120\" y=\"110\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">flow →</text><line x1=\"60\" y1=\"120\" x2=\"170\" y2=\"120\" stroke=\"#2980B9\" stroke-width=\"3\" marker-end=\"url(#pipelaying-2-12-pipelaying-arrb)\"/><text x=\"310\" y=\"230\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">↓ flow</text><line x1=\"300\" y1=\"180\" x2=\"300\" y2=\"270\" stroke=\"#2980B9\" stroke-width=\"3\" marker-end=\"url(#pipelaying-2-12-pipelaying-arrb)\"/><polygon points=\"300,120 360,120 360,180 300,180\" fill=\"#9AA3AE\" opacity=\"0.25\"/><line x1=\"300\" y1=\"120\" x2=\"470\" y2=\"290\" stroke=\"#C0392B\" stroke-width=\"5\" marker-end=\"url(#pipelaying-2-12-pipelaying-arr)\"/><text x=\"410\" y=\"210\" font-size=\"14\" font-weight=\"700\" fill=\"#C0392B\">Net thrust</text><text x=\"410\" y=\"228\" font-size=\"12\" fill=\"#C0392B\">(bisector of bend)</text><polygon points=\"300,180 360,300 470,300 470,250 380,250 340,180\" fill=\"#B0B6BE\" stroke=\"#7C828A\" stroke-width=\"2\"/><text x=\"362\" y=\"282\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">CONCRETE</text><text x=\"362\" y=\"298\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">THRUST BLOCK</text><line x1=\"560\" y1=\"110\" x2=\"560\" y2=\"150\" stroke=\"#2C7A4B\" stroke-width=\"3\" marker-end=\"url(#pipelaying-2-12-pipelaying-arrb)\"/><text x=\"540\" y=\"100\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">Straight run:</text><text x=\"540\" y=\"170\" font-size=\"12\" fill=\"#2C7A4B\">forces balance,</text><text x=\"540\" y=\"188\" font-size=\"12\" fill=\"#2C7A4B\">no net thrust</text><text x=\"540\" y=\"230\" font-size=\"12\" fill=\"#1B3A5C\">Block bears against</text><text x=\"540\" y=\"248\" font-size=\"12\" fill=\"#1B3A5C\">solid soil, not</text><text x=\"540\" y=\"266\" font-size=\"12\" fill=\"#1B3A5C\">the joint.</text>"
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "Push-on joints seal pressure but do not RESTRAIN it. Sealing (the rubber gasket) and restraint (thrust block or restrained joint) are two separate jobs — at every bend, tee, reducer, valve and dead-end you must provide restraint, or pressure will eventually walk the fitting out and open the joint."
          },
          {
            "type": "example",
            "title": "GWCL scenario — a community-funded extension to a new estate",
            "text": "An estate asks GWCL to extend a 200 mm main 600 m to its gate, funded by the residents' association. GWCL first models the network for demand, flow and pressure at the take-off point, then notifies DUR and ECG and pulls permits. Pipes, the sluice valve, the tee at the take-off and all fittings are delivered and stacked (max 2 m high, larger diameters at the bottom) BEFORE a single metre of trench is opened. The crew pegs the route along the fence-wall line, opens no more than two days of trench at a time, lays a 100 mm sand bed compacted in one lift, faces every bell toward the gate, casts thrust blocks at the take-off tee and the two road-crossing bends, pressure-tests and disinfects, then backfills with 300 mm sand cover under 1 m of approved fill. On completion GWCL formally takes over the main to own, operate and maintain it — which is exactly why it had to be built to GWCL's standard, not the contractor's convenience."
          },
          {
            "type": "exercise",
            "prompt": "A crew on rocky ground has opened a long, neat trench but — to save a delivery slip — laid the pipe on a 100 mm sand bed and cast no thrust block at the single 45° bend, planning to add it 'after the line holds pressure.' Name the two SOP breaches and the failure each invites.",
            "answer": "(1) Bedding too thin for rock: rocky ground requires a 300 mm sand bed, not 100 mm. With only 100 mm, hard rock points can press through and crack the pipe wall under load. (2) No thrust restraint at the bend: the 45° bend generates an unbalanced outward thrust that the push-on joint cannot resist; under test or service pressure the fitting can move and pull the joint open. Restraint (a properly sized thrust block bearing on undisturbed soil) must be in place BEFORE pressurising — you cannot safely 'add it after it holds.'"
          }
        ],
        "sources": [
          {
            "title": "GWCL Standard Operating Procedures for Water Distribution — Pipe Laying, Excavation, Sand Bedding, Pipe Handling & Storage"
          },
          {
            "title": "https://www.mcwaneductile.com/blog/what-trenching-and-excavation-guidelines-are-important-when-installing-ductile-iron-pipe/"
          },
          {
            "title": "https://www.firstsupply.com/Knowledge-Center/water-main-joint-restraints"
          }
        ]
      },
      {
        "tier": 3,
        "title": "Deep Dive",
        "minutes": 20,
        "buildsOn": "Core Mechanics",
        "recap": "You already know the GWCL sequence: notify agencies, cut pavement, set out and peg the line, open-cut a straight trench to the Trench Excavation Detail, lay sand bedding, place the pipe bell-forward, side-fill and compact, and keep the trench dry. Now we go beneath the procedure to the soil mechanics, the load paths, and the design logic that decide whether a buried main lives 80 years or fails in its first rains.",
        "teaser": "Why does a thin-walled pipe survive a 30-tonne truck passing overhead? The answer is not the pipe. It is the soil you compact beside it — and the GWCL '+0.4 m' and '100 mm sand bed' rules are the field shorthand for a structural system you are quietly building every metre.",
        "blocks": [
          {
            "type": "lead",
            "text": "A buried water main is not a pipe carrying a load — it is a pipe-soil system, and the soil you compact around the pipe carries most of the load to the pipe in the first place."
          },
          {
            "type": "h",
            "text": "First principles: where does the weight actually go?"
          },
          {
            "type": "p",
            "text": "Stand a backhoe over a freshly laid 200 mm pipe and your instinct says the pipe must resist the wheel load. It does not — at least not alone. The load on top of a buried pipe is the sum of two things: the dead earth load (the prism of soil from the pipe crown up to ground level) and the live load (traffic, plant, the backhoe itself). AWWA M41 quantifies the dead load by assuming backfill weighs about 120 lb/ft3 (roughly 1,900 kg/m3), so every metre of cover adds a predictable vertical pressure. The GWCL rule of a minimum 1 m clearance from the pipe surface to ground level is exactly this earth-load decision: enough cover that surface traffic loads spread and attenuate before they reach the crown, but not so much that the dead load itself crushes the pipe."
          },
          {
            "type": "p",
            "text": "Here is the counter-intuitive part. That vertical load does not simply press down on the pipe crown. A flexible pipe (PVC, HDPE, the materials GWCL increasingly lays) deflects slightly under load — it tries to go oval, pushing out at the springline (the 3-o'clock and 9-o'clock line, the widest point). The compacted side-fill soil pushes back. This passive soil resistance is what actually carries the load. AWWA M55 (PE pipe) and M41 (ductile iron) both express this as a soil modulus, E-prime: the stiffer and better-compacted the soil beside the pipe, the more load the system carries and the less the pipe deflects. So when the GWCL SOP insists the trench width be at least pipe diameter + 0.4 m 'to allow proper side-fill compaction,' it is not a clearance nicety. It is the load-bearing requirement. Too narrow, you cannot get a compactor into the haunch, the soil cannot push back, and the pipe carries the full load alone."
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "The pipe is the formwork; the compacted soil is the structure. A perfect pipe in loose, un-compacted side-fill will deflect and fail. An ordinary pipe in well-compacted bedding and haunch will outlive the engineer who laid it. Every shovel of sand you tamp under the haunches is structural concrete you are placing by hand."
          },
          {
            "type": "h",
            "text": "The analogy: a hammock, not a shelf"
          },
          {
            "type": "p",
            "text": "Picture two ways to support a sleeping person. A rigid shelf takes the full weight at a few hard contact points — and if a knot in the wood sits under their spine, all the load concentrates there and it cracks. A hammock cradles the body along its whole length, the load shared smoothly, no single hard point. A pipe on a lumpy trench bottom with a sharp stone under it is the shelf with the knot: the SOP's own warning against 'humps, hard objects, large and/or sharp stones, and tree roots.' Sand bedding turns the shelf into a hammock. The 100 mm sand bed (300 mm in rock) spreads the reaction uniformly along the barrel so no point bears more than its share. The 'cover' of 300 mm over the pipe in the GWCL detail is the blanket — it keeps the next, coarser backfill layer from dropping a stone straight onto the crown."
          },
          {
            "type": "callout",
            "label": "Analogy",
            "text": "Bedding is the hammock; the pipe is the sleeper. A hammock works because the load is shared along its whole length and there are no hard knots. Lay a pipe on raw trench bottom and you have built a shelf with a knot under the spine — and the spine is where ductile iron cracks and PVC splits."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "layers",
              "title": "The trench as a layered structural system (bottom to top)",
              "caption": "Each layer in the GWCL Trench Excavation Detail does one structural job. Read it as a stack, not as 'filling a hole.'",
              "layers": [
                {
                  "label": "Trench bottom (foundation)",
                  "sub": "Uniform, no humps/stones/roots; over-excavate only on Engineer's order"
                },
                {
                  "label": "Sand bedding 100 mm (300 mm in rock)",
                  "sub": "The hammock — spreads reaction along the barrel, set to grade"
                },
                {
                  "label": "Haunch zone (springline down)",
                  "sub": "Hand-tamped side-fill; THIS carries the load by passive resistance"
                },
                {
                  "label": "Initial backfill / cover 300 mm",
                  "sub": "Blanket over crown — protects pipe from coarse backfill stones"
                },
                {
                  "label": "Main backfill to ground level (≥1 m cover)",
                  "sub": "Dead earth load + spreads live traffic load before it reaches crown"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Exhaustive enumeration: every way a trench-laid main goes wrong (and the SOP clause that prevents it)"
          },
          {
            "type": "points",
            "title": "Failure modes vs. the GWCL control",
            "items": [
              "Point loading / barrel cracking — pipe rests on a stone, hump, or tree root; reaction concentrates at one point. Control: uniform trench bottom + 100/300 mm sand bedding compacted in ≤100 mm layers.",
              "Excessive ovalisation / ring deflection — loose or absent haunch support lets the pipe go oval under load until joints leak or PVC cracks. Control: trench width ≥ pipe Ø + 0.4 m so a compactor reaches the haunches.",
              "Trench cave-in (worker death + re-excavation cost) — unsupported walls collapse, especially in saturated or sandy soil. Control: wall slope/shoring to soil stability; never open trench >2 days ahead.",
              "Contamination of the new main — surface water, mud, or sewage enters open pipe ends. Control: keep water out of the trench; plug open ends water-tight when laying stops (mirrors AWWA C651).",
              "Pipe flotation / uplift — groundwater floats an empty pipe out of bed before backfill. Control: dewater and keep the trench dry before and during bedding (AWWA C600 practice).",
              "Joint leakage on curves — a straight trench forces over-deflected joints on a curved alignment. Control: widen the trench on curves to allow permissible joint deflection.",
              "Settlement / sag after commissioning — bedding not true to gradient or not compacted to grade leaves voids the pipe later drops into. Control: bedding 'true to the gradient,' compacted in ≤100 mm layers.",
              "Damaged pipe wall before it even goes in — dragging pipe on the ground, hook/chain contact, drops gouge ductile-iron lining or scratch PVC. Control: lift with webbing slings/straps, never drag, never hook.",
              "Wrong-way laying / repeated dry-fitting — spigot-first laying makes every joint a fight. Control: lay bell-end toward the direction of work so the spigot enters the previously laid bell.",
              "Future road re-cutting — repairs need a fresh pavement cut every time. Control: cut once, place sleeves/ducts of correct size now to avoid future cutting."
            ]
          },
          {
            "type": "h",
            "text": "Decision matrix: bedding and trench by ground condition"
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Choosing bedding, width and wall protection by ground type",
              "caption": "Synthesised from the GWCL Sand Bedding rules with AWWA M41/M55 load logic and OSHA-style wall-stability thinking. Always defer to the project Trench Excavation Detail and the Engineer.",
              "columns": [
                {
                  "head": "Normal/firm soil",
                  "items": [
                    "Sand bed 100 mm, cover 300 mm",
                    "Width ≥ Ø + 0.4 m for haunch compaction",
                    "Walls per soil stability; modest slope",
                    "Compact bedding in ≤100 mm layers"
                  ]
                },
                {
                  "head": "Rocky ground",
                  "items": [
                    "Sand bed 300 mm, cover 300 mm (cushion over rock)",
                    "Trim/break rock so bottom is uniform",
                    "No sharp stones touching the barrel",
                    "Sandbags as bedding where needed"
                  ]
                },
                {
                  "head": "Wet / high water table",
                  "items": [
                    "Dewater — keep trench dry before bedding",
                    "Plug pipe ends water-tight when laying stops",
                    "Free-draining bedding; guard against flotation",
                    "Backfill promptly to resist uplift"
                  ]
                },
                {
                  "head": "Unstable / sandy soil",
                  "items": [
                    "Shore or slope walls — high cave-in risk",
                    "Never open >2 days ahead",
                    "Sandbags/select fill for a competent bed",
                    "Compact side-fill to develop passive support"
                  ]
                }
              ]
            }
          },
          {
            "type": "svg",
            "title": "Pipe-soil load path",
            "caption": "Vertical earth + traffic load reaches the crown, the flexible pipe tries to go oval, and the compacted haunch soil pushes back. The side-fill — not the pipe wall — carries most of the load.",
            "viewBox": "0 0 760 360",
            "body": "<rect x=\"6\" y=\"6\" width=\"748\" height=\"348\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><defs><linearGradient id=\"pipelaying-3-13-pipelaying-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><linearGradient id=\"pipelaying-3-13-pipelaying-soil\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E0E6ED\"/><stop offset=\"1\" stop-color=\"#C9B79C\"/></linearGradient></defs><text x=\"28\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Pipe-soil load path: the soil carries the load</text><rect x=\"40\" y=\"60\" width=\"680\" height=\"40\" fill=\"url(#pipelaying-3-13-pipelaying-soil)\" stroke=\"#9AA3AE\"/><text x=\"52\" y=\"85\" font-size=\"12\" fill=\"#1B3A5C\">Backfill to ground level — dead earth load (≈120 lb/ft³ in M41)</text><g stroke=\"#C0392B\" stroke-width=\"3\"><line x1=\"150\" y1=\"105\" x2=\"150\" y2=\"150\" marker-end=\"url(#pipelaying-3-13-pipelaying-arrow)\"/><line x1=\"300\" y1=\"105\" x2=\"300\" y2=\"150\" marker-end=\"url(#pipelaying-3-13-pipelaying-arrow)\"/><line x1=\"450\" y1=\"105\" x2=\"450\" y2=\"150\" marker-end=\"url(#pipelaying-3-13-pipelaying-arrow)\"/><line x1=\"600\" y1=\"105\" x2=\"600\" y2=\"150\" marker-end=\"url(#pipelaying-3-13-pipelaying-arrow)\"/></g><defs><marker id=\"pipelaying-3-13-pipelaying-arrow\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0 0 L8 4 L0 8 Z\" fill=\"#C0392B\"/></marker></defs><text x=\"360\" y=\"128\" font-size=\"12\" fill=\"#C0392B\" font-weight=\"700\">vertical load (earth + traffic)</text><rect x=\"40\" y=\"150\" width=\"680\" height=\"150\" fill=\"#EFEAE0\" stroke=\"#9AA3AE\"/><ellipse cx=\"380\" cy=\"225\" rx=\"66\" ry=\"60\" fill=\"none\" stroke=\"#1B3A5C\" stroke-width=\"4\" stroke-dasharray=\"4 4\"/><ellipse cx=\"380\" cy=\"225\" rx=\"60\" ry=\"66\" fill=\"url(#pipelaying-3-13-pipelaying-water)\" stroke=\"#1B3A5C\" stroke-width=\"4\"/><text x=\"352\" y=\"230\" font-size=\"12\" fill=\"#FFFFFF\" font-weight=\"700\">PIPE</text><text x=\"300\" y=\"160\" font-size=\"11\" fill=\"#9AA3AE\">dashed = deflected (oval) shape, exaggerated</text><g stroke=\"#2C7A4B\" stroke-width=\"3\"><line x1=\"300\" y1=\"225\" x2=\"318\" y2=\"225\" marker-end=\"url(#pipelaying-3-13-pipelaying-arrowg)\"/><line x1=\"460\" y1=\"225\" x2=\"442\" y2=\"225\" marker-end=\"url(#pipelaying-3-13-pipelaying-arrowg)\"/></g><defs><marker id=\"pipelaying-3-13-pipelaying-arrowg\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"4\" orient=\"auto\"><path d=\"M0 0 L8 4 L0 8 Z\" fill=\"#2C7A4B\"/></marker></defs><text x=\"150\" y=\"205\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">compacted</text><text x=\"150\" y=\"221\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">haunch pushes</text><text x=\"150\" y=\"237\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">back (passive E′)</text><text x=\"470\" y=\"221\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">side-fill</text><text x=\"470\" y=\"237\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">resistance</text><rect x=\"40\" y=\"300\" width=\"680\" height=\"22\" fill=\"#D9C9A8\" stroke=\"#9AA3AE\"/><text x=\"52\" y=\"316\" font-size=\"12\" fill=\"#7a5c2e\" font-weight=\"700\">Sand bedding 100 mm — spreads reaction along barrel (the hammock)</text>"
          },
          {
            "type": "svg",
            "title": "Trench width & the haunch you must reach",
            "caption": "The +0.4 m over pipe diameter is not slack — it is the working space a compactor needs to tamp the haunch zone, the soil that actually carries the load.",
            "viewBox": "0 0 760 340",
            "body": "<rect x='6' y='6' width='748' height='328' rx='12' fill='#FAFBFD' stroke='#E6EAF0'/><text x='28' y='34' font-size='16' font-weight='700' fill='#1B3A5C'>Trench width ≥ pipe Ø + 0.4 m — why the 0.4 m matters</text><line x1='180' y1='70' x2='180' y2='300' stroke='#9AA3AE' stroke-width='2'/><line x1='580' y1='70' x2='580' y2='300' stroke='#9AA3AE' stroke-width='2'/><rect x='180' y='70' width='400' height='230' fill='#EFEAE0' stroke='none'/><line x1='180' y1='300' x2='580' y2='300' stroke='#7a5c2e' stroke-width='3'/><circle cx='380' cy='205' r='62' fill='#0F5C8A' stroke='#1B3A5C' stroke-width='4'/><text x='360' y='210' font-size='13' fill='#FFFFFF' font-weight='700'>Ø</text><line x1='318' y1='205' x2='442' y2='205' stroke='#FFFFFF' stroke-width='1.5' stroke-dasharray='3 3'/><rect x='180' y='262' width='400' height='38' fill='#D9C9A8' stroke='#9AA3AE'/><text x='300' y='286' font-size='11' fill='#7a5c2e' font-weight='700'>sand bedding 100 mm</text><g fill='#2C7A4B'><path d='M250 250 l-14 -8 v16 z'/><path d='M510 250 l14 -8 v16 z'/></g><text x='196' y='245' font-size='11' fill='#2C7A4B' font-weight='700'>0.2 m</text><text x='526' y='245' font-size='11' fill='#2C7A4B' font-weight='700'>0.2 m</text><text x='230' y='200' font-size='12' fill='#2C7A4B' font-weight='700' transform='rotate(-90 230 200)'>haunch — compact here</text><text x='505' y='200' font-size='12' fill='#2C7A4B' font-weight='700' transform='rotate(90 505 200)'>haunch — compact here</text><line x1='180' y1='320' x2='580' y2='320' stroke='#1B3A5C' stroke-width='1.5'/><text x='320' y='335' font-size='12' fill='#1B3A5C' font-weight='700'>trench width = Ø + 0.4 m</text><text x='600' y='120' font-size='12' fill='#C0392B' font-weight='700'>Too narrow?</text><text x='600' y='140' font-size='11' fill='#C0392B'>no room to tamp</text><text x='600' y='156' font-size='11' fill='#C0392B'>haunch → pipe</text><text x='600' y='172' font-size='11' fill='#C0392B'>deflects, leaks</text>"
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario — 200 mm PVC main along a feeder road, rocky patch and a stream crossing",
            "text": "A community-funded extension runs a 200 mm (DN200) PVC main 600 m along a feeder road in a GWCL district. Setting-out: peg the route at the designated Right of Way near the fence-wall line, straight and centred. Trench width: 0.200 + 0.4 = 0.6 m minimum; on the two curved bends near the market, widen further so the joints can take their permissible deflection. Depth: enough for ≥1 m cover over the pipe surface per the Trench Excavation Detail. First 400 m is firm soil — sand bed 100 mm, cover 300 mm. At chainage 410–470 m the trench hits rock — switch to a 300 mm sand bed (still 300 mm cover) so no broken rock touches the barrel; break the rock with a jackhammer to a uniform bottom, no sharp points up. At 520 m a seasonal stream crosses and groundwater seeps in — dewater to keep the trench dry, lay free-draining bedding, plug the open pipe end water-tight at end of shift, and backfill that reach promptly so the empty pipe cannot float. Throughout: lay bell-forward, lift with webbing slings (never drag), open no more than two days of trench ahead, and compact bedding and haunch in ≤100 mm layers. Result: a 200 mm system where the compacted side-fill — not the PVC wall — quietly carries the road traffic for decades, and GWCL takes the main over fully tested and uncontaminated."
          },
          {
            "type": "exercise",
            "prompt": "A crew is laying DN300 ductile iron under a busy road. To save time they cut the trench to exactly 300 mm wide (just the pipe diameter), lay 100 mm sand bedding, drop the pipe in, and immediately backfill straight over the top with the excavated material, including a few fist-sized stones. Within a year the road over the main starts to develop a longitudinal depression and a joint begins to weep. Identify the THREE distinct SOP/first-principles violations and the failure each one drives.",
            "answer": "(1) Trench width = Ø with no +0.4 m. There is no haunch space, so no compactor or tamper can reach beside the pipe. The side-fill is never compacted, passive soil resistance (E-prime) is near zero, and the flexible-to-semi-rigid pipe carries the load alone and ovalises — this opens the joint and starts the weep. (2) No 300 mm cover blanket; backfilling excavated material with fist-sized stones straight onto the crown point-loads the barrel and lining — the SOP bars hard/large stones near the pipe and requires a clean cover layer. (3) Compacting nothing (or the bedding/haunch not placed in ≤100 mm layers) leaves voids; over months the backfill consolidates and the pipe and road settle into them — that is the longitudinal road depression. The fix the SOP encodes: width ≥ Ø + 0.4 m, hand-tamp the haunch, place 300 mm of clean cover, and compact bedding and side-fill in ≤100 mm layers true to grade."
          }
        ],
        "sources": [
          {
            "title": "ANSI/AWWA C600 — Installation of Ductile-Iron Mains and Their Appurtenances",
            "publisher": "American Water Works Association"
          },
          {
            "title": "AWWA Manual M41 — Ductile-Iron Pipe and Fittings (trench load, bedding, laying conditions, E-prime)",
            "publisher": "American Water Works Association"
          },
          {
            "title": "AWWA Manual M55 — PE Pipe Design and Installation (haunch zone, embedment, deflection, soil modulus)",
            "publisher": "American Water Works Association"
          },
          {
            "title": "AWWA Manual M23 — PVC Pipe Design and Installation (trench width, compaction, embedment)",
            "publisher": "American Water Works Association"
          },
          {
            "title": "ANSI/AWWA C651 — Disinfecting Water Mains (water-tight plugging of open ends, keep trench dry)",
            "publisher": "American Water Works Association"
          },
          {
            "title": "OSHA 29 CFR 1926 Subpart P — Excavations (soil classification, sloping/benching/shoring, 5 ft rule)",
            "publisher": "U.S. Occupational Safety & Health Administration"
          }
        ]
      },
      {
        "tier": 4,
        "title": "Connections & Mastery",
        "minutes": 10,
        "buildsOn": "Deep Dive",
        "recap": "You now read a trench as a layered structural system — uniform bottom, sand-bedding hammock, load-bearing compacted haunch, cover blanket, and ≥1 m of attenuating backfill — and you can name the failure mode each GWCL clause prevents. This final pass wires Pipe Laying into the rest of the distribution SOP and hands you a pocket cheat-sheet.",
        "teaser": "Pipe laying is never the last word on a trench. Before that soil closes, the main has to pass a pressure test, be disinfected, be flushed, and have its valves and hydrants set. Get the laying wrong and every one of those downstream steps inherits your mistake. Here is how the chain links.",
        "blocks": [
          {
            "type": "lead",
            "text": "Pipe laying is the hinge of the whole distribution SOP — every other procedure either feeds into it or inherits its quality."
          },
          {
            "type": "h",
            "text": "How Pipe Laying connects to the rest of the SOP"
          },
          {
            "type": "points",
            "title": "The chain in and out of the trench",
            "items": [
              "Pressure Testing — you test BEFORE final backfill closes the joints, because exposed joints let you find and fix a leak. A pipe ovalised by un-compacted haunch (the Deep Dive failure) often fails the test — so laying quality is pressure-test quality.",
              "Disinfection (AWWA C651) — the SOP's 'keep water out of the trench' and 'plug open ends water-tight when laying stops' are disinfection rules pulled upstream: a main contaminated during laying cannot be chlorinated clean afterwards.",
              "Flushing — bedding fines, jointing debris and trench mud all have to be flushed out before service; the cleaner you lay (clean fittings, plugged ends), the shorter the flush.",
              "Bursts — most non-corrosion bursts trace back to laying: point loads from stones, voids from poor compaction, over-deflected joints on curves. Good laying is burst prevention you do once.",
              "Valves & Hydrants — these are set into the same trench to the same RoW alignment and need their own bedding/thrust support; the pegged line and Trench Excavation Detail govern them too.",
              "New Service Connections — every future ferrule and saddle taps into the main you laid; correct depth (≥1 m cover) and recorded alignment near the fence-wall line make later tapping safe and findable.",
              "Metering — accurate district metering depends on a tight, leak-free laid network; laying leaks become apparent losses (NRW) the meter can never reconcile."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "Where Pipe Laying sits in the commissioning chain",
              "caption": "Quality at the laying stage propagates downstream — or contaminates every step after it.",
              "orientation": "vertical",
              "steps": [
                {
                  "label": "Design & hydraulic model",
                  "sub": "Demand, flow, pressure at take-off — sets the pipe & route"
                },
                {
                  "label": "Excavate & lay",
                  "sub": "Bedding, haunch, bell-forward, keep dry, plug ends"
                },
                {
                  "label": "Pressure test",
                  "sub": "Joints exposed — find & fix before backfill closes them"
                },
                {
                  "label": "Disinfect (C651)",
                  "sub": "Chlorinate; only works if main stayed clean during laying"
                },
                {
                  "label": "Flush & sample",
                  "sub": "Clear fines/debris; coliform clearance before service"
                },
                {
                  "label": "Backfill, commission, hand over to GWCL",
                  "sub": "GWCL owns, operates & maintains the main"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Pocket cheat-sheet — Pipe Laying & Excavation"
          },
          {
            "type": "points",
            "title": "Numbers to carry in your head",
            "items": [
              "Cover: minimum 1 m from pipe surface to ground level (per Trench Excavation Detail).",
              "Trench width: pipe Ø + 0.4 m minimum — the haunch-compaction rule, widen on curves.",
              "Sand bed normal ground: 100 mm bed, 300 mm cover.",
              "Sand bed rocky ground: 300 mm bed, 300 mm cover.",
              "Compaction: bedding/side-fill in layers ≤100 mm thick, true to grade.",
              "Open trench: never more than 2 days ahead of laying (cave-in control).",
              "Stack/store: max stack height 2 m; pipes on wooden battens; larger Ø & higher rating at the bottom."
            ]
          },
          {
            "type": "steps",
            "title": "The do-it-right field sequence",
            "items": [
              "Notify agencies (DUR, GHA, ECG, telecoms); get permits; confirm all materials are on hand before any excavation.",
              "Cut pavement (concrete cutter / jackhammer) and place sleeves/ducts now to avoid future cuts; never use asphalt/concrete debris as backfill.",
              "Set out and peg the straight route at the designated RoW near the fence-wall line; protect trees.",
              "Open-cut to the Trench Excavation Detail; slope/shore walls to soil stability; keep the trench dry.",
              "Lay sand bedding to grade, compacted ≤100 mm layers; uniform bottom, no stones/roots/humps.",
              "Lower pipe with webbing slings (never drag/hook), bell-end toward the work; lay opposite the spoil side.",
              "Place and tamp haunch + side-fill in ≤100 mm layers; add 300 mm cover before main backfill.",
              "Plug open ends water-tight at end of shift; then pressure test, disinfect, flush, backfill, commission, hand over."
            ]
          },
          {
            "type": "exercise",
            "prompt": "A donor-funded main was laid, backfilled and the road reinstated in a single push to meet a deadline — no pressure test, no disinfection. Two weeks after commissioning, residents report cloudy water and the district shows unexplained night-flow. Using the connection chain, explain which downstream SOP steps were skipped and what each would have caught.",
            "answer": "Two steps were skipped and a third was compromised. (1) Pressure testing was skipped — and because backfill already closed the joints, any leak (e.g. a joint over-deflected on a curve or ovalised by poor haunch compaction) is now hidden under the road, showing up only as unexplained district night-flow / NRW. Testing before backfill would have exposed it. (2) Disinfection (C651) was skipped — a main laid without plugging or chlorination retains construction contamination, which is the cloudy water and a coliform risk; flushing + chlorination + coliform sampling would have caught and cleared it. (3) Flushing was therefore also missing, so bedding fines and jointing debris stayed in the line, adding to the turbidity. The lesson: the deadline did not save time — it pushed the failures downstream where they cost far more to find."
          },
          {
            "type": "exercise",
            "prompt": "Quick recall: a crew laying DN250 wants to know the minimum trench width and the normal-ground sand bedding/cover. Give the numbers and state the single first-principles reason the +0.4 m exists.",
            "answer": "Minimum trench width = 0.250 + 0.4 = 0.65 m. Normal-ground bedding = 100 mm sand bed with 300 mm cover. The +0.4 m exists so a compactor/tamper can reach the haunch zone and compact the side-fill; that compacted soil provides the passive resistance (E-prime) that actually carries the load and limits pipe deflection — without it the pipe carries the load alone and ovalises."
          },
          {
            "type": "callout",
            "label": "Mastery check",
            "text": "You have mastered Pipe Laying when you can stand over an open trench and read it as a structure, not a hole: name the load path (earth + traffic → crown → ovalisation → compacted haunch pushes back), justify every GWCL number from first principles (why 1 m cover, why Ø + 0.4 m, why 100/300 mm bedding), and trace the consequence of a shortcut all the way to the pressure test, the disinfection sample, and the district night-flow it will eventually show up in. If you can do that, the soil — not luck — is carrying your main."
          }
        ],
        "sources": []
      }
    ]
  },
  {
    "id": "pressure",
    "name": "Pressure Testing of Pipelines",
    "summary": "Proving a new or repaired main holds pressure before it carries water.",
    "cards": [
      {
        "q": "What is the purpose of pressure testing a water main before commissioning?",
        "a": "To prove the installed pipeline is watertight and structurally sound. It confirms joints, fittings, thrust blocks and the pipe wall can safely hold pressure, so leaks and weak points are found and fixed before the main goes into service carrying potable water to customers."
      },
      {
        "q": "What test pressure does GWCL apply to a pipeline, and where is it measured?",
        "a": "1.5 times the design (working) pressure, applied and measured at the LOWEST point in the pipe system, because that is where static head makes the internal pressure highest. The test pump and pressure gauge are connected at that lowest point."
      },
      {
        "q": "Why must the test pump and gauge be connected at the lowest point of the section?",
        "a": "Because water weight adds static head as you go down. The lowest point already carries the most pressure, so testing there guarantees every higher point in the section also reaches at least its required test pressure. Reading at the lowest point gives the worst-case, most conservative value."
      },
      {
        "q": "Why must all trapped air be bled out before the test starts?",
        "a": "Air is compressible; water is not. Trapped air acts like a hidden spring that masks small leaks, makes the pressure reading drift, and stores dangerous energy that can turn a rupture into a violent failure. Bleeding air gives a clean, stable, safe hydrostatic test."
      },
      {
        "q": "Why does GWCL add water at hourly intervals for the first 3 hours before the real test begins?",
        "a": "The pipe (especially HDPE) expands and creeps slightly under pressure, so it absorbs water and the pressure drifts down. Topping up hourly for about 3 hours keeps it at test pressure while this initial expansion completes. After roughly 4 hours expansion is finished and the true leak test can start."
      },
      {
        "q": "What must cure before any pressure test is conducted, and why?",
        "a": "All thrust blocks and pipe anchors must cure to their design strength first. They resist the unbalanced thrust forces at bends, tees and dead-ends. Pressurising before the concrete cures risks blowing out a bend or shifting a joint, causing failure and injury."
      },
      {
        "q": "Distinguish design (working) pressure from test pressure.",
        "a": "Design/working pressure is the normal operating pressure the pipeline carries in service. Test pressure is the higher proving pressure applied temporarily during commissioning, typically 1.5 times the design pressure, to demonstrate a margin of safety and reveal weaknesses before service."
      },
      {
        "q": "Why is water, not air, used for hydrostatic testing?",
        "a": "Water is nearly incompressible, so it stores very little energy at high pressure. If the pipe fails, a water test releases its energy harmlessly. Compressed air or gas stores enormous energy and can rupture violently, making pneumatic testing far more dangerous for water mains."
      },
      {
        "q": "What is reinstatement, and what is GWCL's rule on concrete/asphalt reinstatement timing?",
        "a": "Reinstatement is restoring disturbed ground and surfaces to their original condition after pipe laying. GWCL restores damaged areas generally, but reinstatement of concrete/asphalt pavement is done only AFTER hydro (pressure) testing is complete, so the surface need not be reopened if the test reveals a leak to repair."
      },
      {
        "q": "What are GWCL's rules for marker posts along a pipeline?",
        "a": "Markers are placed every 200 m (except along permanent roads) and at sluice valves, air valves, washouts, hydrants and road crossings. Each marker shows the asset type, size, material, pipe ID, install depth, and the slope to the next marker."
      },
      {
        "q": "After a pressure test passes but before the surface is reinstated, what does GWCL require for the work area?",
        "a": "The area must be secured with barricades and warning signs per GWCL safety regulations to protect the newly restored portion until the concrete has cured."
      },
      {
        "q": "Why is a leak much cheaper to find during a pressure test than after commissioning?",
        "a": "During testing the trench is still open or freshly backfilled and the surface is not yet reinstated, so a fault is exposed and accessible. After commissioning, finding and reaching a leak means re-excavating cured pavement, interrupting supply, and risking contamination of treated water."
      }
    ],
    "digests": [
      {
        "tier": 1,
        "title": "The Gist",
        "minutes": 2,
        "buildsOn": "",
        "recap": "",
        "teaser": "Before a single customer tap is fed, the new main is filled with water, squeezed to 1.5 times its working pressure, and watched. Pass, and it earns the right to carry water.",
        "blocks": [
          {
            "type": "lead",
            "text": "A pressure test is the pipeline's final exam: fill it, squeeze it to one-and-a-half times its working pressure, and prove it holds before it is ever trusted to carry water to a single customer."
          },
          {
            "type": "points",
            "title": "What to hold in your head",
            "items": [
              "Purpose — prove the new or repaired main is watertight and strong enough, so leaks and weak joints are caught BEFORE it goes into service.",
              "The number — GWCL tests at 1.5 times the design (working) pressure, applied at the LOWEST point of the section where pressure is highest.",
              "Water, not air — water barely compresses, so a failure releases little energy. That makes hydrostatic testing safe; air testing is dangerous.",
              "Bleed the air — every pocket of trapped air must be vented first, or it hides leaks and stores hazardous energy.",
              "Let it settle — top up the pressure hourly for about 3 hours while the pipe expands; after ~4 hours expansion is done and the real leak watch begins.",
              "Cure first, reinstate last — thrust blocks and anchors must cure before testing; concrete/asphalt is reinstated only AFTER the test passes."
            ]
          }
        ],
        "sources": []
      },
      {
        "tier": 2,
        "title": "Core Mechanics",
        "minutes": 9,
        "buildsOn": "The Gist",
        "recap": "You know the test exists to prove a new main holds 1.5x its working pressure, using water, with air bled out and thrust blocks cured. Now we open the bonnet on HOW the test is set up, run, and judged.",
        "teaser": "Why the lowest point? Why hourly top-ups? Why does HDPE 'drink' water before it settles? Walk the full procedure from filling the line to securing the trench.",
        "blocks": [
          {
            "type": "h",
            "text": "First principles: pressure is just trapped force looking for a way out"
          },
          {
            "type": "p",
            "text": "A pipeline in service is a tube of moving water under pressure. Every joint, fitting, bend and weld is a potential escape route. The pressure test deliberately raises the internal pressure ABOVE normal service to a proving level, holds it, and watches whether the pipe can keep that force trapped. If it can, every weak point that would have failed in service has either held or revealed itself now, while it is cheap and safe to fix."
          },
          {
            "type": "p",
            "text": "Two facts drive the whole procedure. First, water is essentially incompressible — squeeze it and it does not shrink, so a tiny leak shows up immediately as a falling gauge. Second, water has weight, so the deeper down the pipe you go, the more static head piles on top. These two facts explain why GWCL connects the pump and gauge at the LOWEST point and tests with water rather than air."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "The test pressure chain of reasoning",
              "caption": "Each link follows from the one before it — this is why the procedure looks the way it does.",
              "steps": [
                {
                  "label": "Water is incompressible",
                  "sub": "a leak drops the gauge instantly"
                },
                {
                  "label": "Water has weight",
                  "sub": "static head is highest at the lowest point"
                },
                {
                  "label": "Test at the lowest point",
                  "sub": "guarantees every higher point also passes"
                },
                {
                  "label": "1.5x design pressure",
                  "sub": "builds in a safety margin over service"
                },
                {
                  "label": "Hold and watch",
                  "sub": "steady gauge = watertight pipe"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Why the lowest point — static head, drawn out"
          },
          {
            "type": "p",
            "text": "Imagine the test section dips through a valley. The water sitting in the pipe presses down on itself. At the bottom of the valley the pipe carries not only the pump pressure but also the weight of all the water standing above it — that extra is the static head. So the lowest point always sees the highest pressure. If you make sure the lowest point reaches the required test pressure, every point higher up is automatically tested to at least its own required value. That is why GWCL specifies that the pump and gauge connect at the lowest point of the system."
          },
          {
            "type": "svg",
            "title": "Static head: why the lowest point is the worst case",
            "caption": "Every 10 m of water column above a point adds ~1 bar of static pressure. The valley low point carries the highest total head — so the test gauge, the test pressure calculation, and most bursts all live there.",
            "viewBox": "0 0 760 360",
            "body": "<defs><linearGradient id=\"pr2lp-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><linearGradient id=\"pr2lp-ground\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E8E2D4\"/><stop offset=\"1\" stop-color=\"#D8D0BC\"/></linearGradient><marker id=\"pr2lp-ah\" markerWidth=\"9\" markerHeight=\"9\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#C0392B\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"348\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">STATIC HEAD: the valley point feels every metre of water above it</text><path d=\"M40 120 L180 120 L330 250 L480 250 L620 150 L720 150 L720 310 L40 310 Z\" fill=\"url(#pr2lp-ground)\" stroke=\"#C9BFA8\"/><path d=\"M60 110 L185 110 Q260 110 320 188 L335 240 L475 240 Q520 240 560 205 L625 140 L700 140\" fill=\"none\" stroke=\"#9AA3AE\" stroke-width=\"22\" stroke-linecap=\"round\"/><path d=\"M60 110 L185 110 Q260 110 320 188 L335 240 L475 240 Q520 240 560 205 L625 140 L700 140\" fill=\"none\" stroke=\"url(#pr2lp-water)\" stroke-width=\"14\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"110\" r=\"8\" fill=\"#2C7A4B\"/><text x=\"72\" y=\"92\" font-size=\"12\" font-weight=\"600\" fill=\"#2C7A4B\">A · ridge (el. 60 m)</text><circle cx=\"405\" cy=\"240\" r=\"9\" fill=\"#C0392B\"/><text x=\"352\" y=\"282\" font-size=\"13\" font-weight=\"700\" fill=\"#C0392B\">B · valley low point (el. 20 m)</text><circle cx=\"665\" cy=\"140\" r=\"8\" fill=\"#2C7A4B\"/><text x=\"636\" y=\"122\" font-size=\"12\" font-weight=\"600\" fill=\"#2C7A4B\">C · hill (el. 48 m)</text><line x1=\"405\" y1=\"110\" x2=\"405\" y2=\"232\" stroke=\"#C0392B\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\" marker-end=\"url(#pr2lp-ah)\"/><text x=\"413\" y=\"150\" font-size=\"12\" fill=\"#C0392B\">40 m of water above B</text><text x=\"413\" y=\"166\" font-size=\"12\" fill=\"#C0392B\">= ~4 bar EXTRA at B</text><g><rect x=\"40\" y=\"318\" width=\"210\" height=\"1\" fill=\"none\"/><rect x=\"80\" y=\"200\" width=\"26\" height=\"60\" rx=\"4\" fill=\"#2C7A4B\" opacity=\"0.8\"/><rect x=\"392\" y=\"160\" width=\"26\" height=\"100\" rx=\"4\" fill=\"#C0392B\" opacity=\"0.85\"/><rect x=\"652\" y=\"188\" width=\"26\" height=\"72\" rx=\"4\" fill=\"#2C7A4B\" opacity=\"0.8\"/><text x=\"74\" y=\"195\" font-size=\"11\" font-weight=\"700\" fill=\"#2C7A4B\">P at A</text><text x=\"385\" y=\"152\" font-size=\"11\" font-weight=\"700\" fill=\"#C0392B\">P at B = MAX</text><text x=\"645\" y=\"182\" font-size=\"11\" font-weight=\"700\" fill=\"#2C7A4B\">P at C</text></g><rect x=\"40\" y=\"46\" width=\"300\" height=\"52\" rx=\"9\" fill=\"#FFFFFF\" stroke=\"#E0E6ED\"/><text x=\"54\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#0E6E6B\">P = ρ · g · h    (≈ 1 bar per 10 m)</text><text x=\"54\" y=\"86\" font-size=\"11.5\" fill=\"#1B3A5C\">pressure grows with the HEIGHT of water above you</text><rect x=\"430\" y=\"300\" width=\"300\" height=\"44\" rx=\"9\" fill=\"#FFF7F5\" stroke=\"#E8C8C2\"/><text x=\"444\" y=\"318\" font-size=\"11.5\" font-weight=\"700\" fill=\"#C0392B\">Field rule (AWWA): compute the 1.5× test pressure</text><text x=\"444\" y=\"334\" font-size=\"11.5\" fill=\"#C0392B\">AT THE LOWEST POINT — that is where the pipe works hardest.</text>"
          },
          {
            "type": "h",
            "text": "The procedure, step by step"
          },
          {
            "type": "steps",
            "title": "How GWCL runs the test",
            "items": [
              "Confirm readiness — verify all thrust blocks and pipe anchors have cured to design strength. Until they have, the pipe is not allowed to be pressurised.",
              "Connect the rig — fit the test pump and pressure gauge at the lowest point of the test section.",
              "Fill the line — completely fill the pipeline with water, filling slowly from the low end so air is pushed ahead of the water toward high points.",
              "Bleed the air — vent every trapped air pocket through air valves and high-point outlets until only solid water remains.",
              "Pressurise — pump the section up to the test pressure of 1.5 times the design pressure, read at the lowest point.",
              "Settle the pipe — add water at hourly intervals for about 3 hours to hold the test pressure while initial expansion and creep take place.",
              "Start the real test — after roughly 4 hours, with expansion complete, hold the pressure for the required period and watch the gauge for leakage.",
              "Judge and act — a steady gauge means the section is watertight; a fall means a leak to locate and repair before retesting.",
              "Secure and reinstate — only after a pass, reinstate concrete/asphalt pavement, and barricade and sign the area until the concrete cures."
            ]
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "The first 3 hours are NOT the leak test — they are the warm-up. Especially with HDPE, the plastic stretches and 'drinks' water under pressure, so the gauge drifts down even with no leak. You top up hourly to hold pressure while the pipe finishes expanding. Only after about 4 hours, when expansion is done, does a falling gauge truly mean a leak."
          },
          {
            "type": "h",
            "text": "Why HDPE behaves differently — the spring that relaxes"
          },
          {
            "type": "p",
            "text": "HDPE is a viscoelastic plastic: under sustained pressure it slowly stretches and the wall creeps outward, swelling the pipe's internal volume. That swelling soaks up water, so the pressure falls even when nothing is leaking. A steel or ductile iron pipe barely does this. This is exactly why the GWCL procedure builds in the hourly top-ups and the 4-hour expansion window before the genuine watertightness test — to separate harmless pipe stretch from a real leak."
          },
          {
            "type": "svg",
            "title": "Pressure-time trace of a passing (and failing) HDPE test",
            "caption": "HDPE creeps: a natural, slowing pressure decay during the expansion phase is the pipe stretching, not a leak. The verdict is read in the test window — a drop that keeps steepening is a leak; one that flattens is the material settling.",
            "viewBox": "0 0 760 360",
            "body": "<defs><marker id=\"pr2tt-ah\" markerWidth=\"9\" markerHeight=\"9\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#1B3A5C\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"348\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">READING THE GAUGE: fill → expansion → test window</text><rect x=\"70\" y=\"56\" width=\"120\" height=\"234\" fill=\"#2980B9\" opacity=\"0.07\"/><rect x=\"190\" y=\"56\" width=\"240\" height=\"234\" fill=\"#B5731C\" opacity=\"0.08\"/><rect x=\"430\" y=\"56\" width=\"250\" height=\"234\" fill=\"#2C7A4B\" opacity=\"0.10\"/><text x=\"92\" y=\"74\" font-size=\"11\" font-weight=\"700\" fill=\"#2980B9\">FILL + BLEED AIR</text><text x=\"252\" y=\"74\" font-size=\"11\" font-weight=\"700\" fill=\"#B5731C\">EXPANSION 3–4 h (EN 805: up to 12 h)</text><text x=\"492\" y=\"74\" font-size=\"11\" font-weight=\"700\" fill=\"#2C7A4B\">TEST WINDOW ≥ 2 h</text><line x1=\"70\" y1=\"290\" x2=\"700\" y2=\"290\" stroke=\"#1B3A5C\" stroke-width=\"2\" marker-end=\"url(#pr2tt-ah)\"/><line x1=\"70\" y1=\"290\" x2=\"70\" y2=\"56\" stroke=\"#1B3A5C\" stroke-width=\"2\" marker-end=\"url(#pr2tt-ah)\"/><text x=\"704\" y=\"304\" font-size=\"11\" fill=\"#1B3A5C\">time</text><text x=\"26\" y=\"60\" font-size=\"11\" fill=\"#1B3A5C\">bar</text><path d=\"M70 286 L120 200 L185 120\" fill=\"none\" stroke=\"#2980B9\" stroke-width=\"3\"/><path d=\"M185 120 C 250 150, 330 166, 430 172\" fill=\"none\" stroke=\"#B5731C\" stroke-width=\"3\"/><text x=\"236\" y=\"132\" font-size=\"11.5\" fill=\"#B5731C\">natural creep decay — slope keeps FLATTENING</text><text x=\"236\" y=\"147\" font-size=\"11.5\" fill=\"#B5731C\">(viscoelastic stretch, NOT a leak)</text><path d=\"M430 172 C 520 176, 600 178, 680 179\" fill=\"none\" stroke=\"#2C7A4B\" stroke-width=\"3.5\"/><text x=\"470\" y=\"160\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">PASS: settles ~flat, drop within allowance</text><path d=\"M430 172 C 510 196, 590 232, 668 274\" fill=\"none\" stroke=\"#C0392B\" stroke-width=\"3\" stroke-dasharray=\"7 5\"/><text x=\"488\" y=\"252\" font-size=\"12\" font-weight=\"700\" fill=\"#C0392B\">FAIL: drop keeps STEEPENING — find the leak</text><line x1=\"430\" y1=\"164\" x2=\"680\" y2=\"164\" stroke=\"#2C7A4B\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"430\" y1=\"190\" x2=\"680\" y2=\"190\" stroke=\"#2C7A4B\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><text x=\"592\" y=\"203\" font-size=\"10.5\" fill=\"#2C7A4B\">allowance band (e.g. ≤5 psi / 2 h rigid)</text><rect x=\"70\" y=\"306\" width=\"610\" height=\"38\" rx=\"9\" fill=\"#FFFFFF\" stroke=\"#E0E6ED\"/><text x=\"84\" y=\"322\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0E6E6B\">Verdict rule: judge the SHAPE, not one reading.</text><text x=\"84\" y=\"337\" font-size=\"11.5\" fill=\"#1B3A5C\">Flattening curve = material settling · Steepening curve = water escaping · Sawtooth = trapped air breathing</text>"
          },
          {
            "type": "points",
            "title": "Two ways the gauge can fool you (and the fix)",
            "items": [
              "Trapped air — compresses like a spring, masking small leaks and making readings drift. Fix: bleed thoroughly from high points before pressurising.",
              "Pipe expansion/creep — HDPE swells under pressure and absorbs water, dropping pressure with no leak. Fix: top up hourly and wait out the ~4 h expansion window before judging.",
              "Temperature swings — warming or cooling water changes pressure independently of leaks. Fix: test in stable conditions and account for it when reading the gauge.",
              "Uncured thrust blocks — can shift under load and open a joint mid-test. Fix: never pressurise until blocks and anchors have cured to design strength."
            ]
          },
          {
            "type": "callout",
            "label": "Field rule",
            "text": "Reinstate last. GWCL restores disturbed ground after laying, but concrete and asphalt pavement go back only AFTER the pressure test passes — so a failed test never means re-breaking a finished road. Until the new surface cures, barricade and sign the area per GWCL safety regulations."
          },
          {
            "type": "example",
            "title": "GWCL scenario — a 600 m DN300 HDPE rising main",
            "text": "A crew finishes a 600 m DN300 HDPE main running downhill from a booster station to a low-lying junction, design pressure 10 bar. They wait for the thrust blocks at the two bends to cure, then connect the pump and gauge at the low junction (the lowest point). They fill slowly from the low end, bleeding air at the high station end, and pump up to 15 bar (1.5 x 10). The gauge sags each hour as the HDPE stretches, so they top up at hours 1, 2 and 3. By hour 4 the gauge holds steady — expansion is done. They hold the required period; the needle stays put. The section passes, they reinstate the road crossing, and barricade it until the concrete cures."
          },
          {
            "type": "exercise",
            "prompt": "A new HDPE section is pumped to test pressure. Over the first two hours the gauge keeps dropping and the crew keeps topping up. A trainee says 'it must be leaking — fail it.' Are they right? Explain.",
            "answer": "Not necessarily. In the first hours an HDPE pipe stretches and creeps under pressure, swelling its volume and absorbing water, so the pressure falls even with zero leakage. That is exactly why GWCL tops up hourly for about 3 hours and waits until roughly 4 hours, when initial expansion is complete, before judging. Only a continued pressure drop AFTER expansion has finished indicates a real leak. The correct call is to keep topping up, let the pipe settle past the 4-hour mark, then watch a steady-state gauge to decide pass or fail."
          }
        ],
        "sources": []
      },
      {
        "tier": 3,
        "title": "Deep Dive",
        "minutes": 20,
        "buildsOn": "Core Mechanics",
        "recap": "You already know GWCL fills the main, bleeds the air, pumps to 1.5x design pressure at the lowest point, lets initial expansion settle for about 4 hours, then holds and watches the gauge for leakage.",
        "teaser": "But WHY 1.5x and not 2x? Why must the gauge sit at the LOWEST point? Why does an HDPE main keep swallowing water for hours even when it is perfectly sound? Today we open the hood on the physics, and you will never read a pressure gauge the same way again.",
        "blocks": [
          {
            "type": "lead",
            "text": "A pressure test is not a strength test of the pipe alone; it is a search for the one place where water can escape, conducted in a sealed system where the only honest witness is a needle on a gauge."
          },
          {
            "type": "h",
            "text": "First principles: what is really happening inside a pressurised main"
          },
          {
            "type": "p",
            "text": "Water is nearly incompressible. Squeeze a litre of water to 16 bar and its volume shrinks by roughly 0.07 percent. This is the secret that makes pressure testing work: in a perfectly rigid, perfectly sealed, perfectly air-free pipe, you would only need to inject a thimble of extra water to send the pressure soaring. So if you have to keep pumping in litre after litre to hold pressure, that water is going somewhere it should not, into a leak, into trapped air being compressed, or into the pipe wall stretching. The whole art of the test is telling those three causes apart."
          },
          {
            "type": "p",
            "text": "Pressure inside the pipe pushes outward on the wall. For a thin-walled pipe this outward push creates a stretching stress around the circumference called hoop stress, and it follows Barlow's relationship: hoop stress equals (pressure x internal diameter) divided by (2 x wall thickness). Double the pressure and you double the hoop stress. This is the equation behind every test pressure GWCL ever sets: the test pressure must be high enough to flush out hidden weaknesses, but never so high that hoop stress crosses the pipe's safe limit."
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "The gauge does not measure leakage. It measures the BALANCE between water you put in and water the system loses or absorbs. A steady needle means the books are balanced; a falling needle means water is leaving faster than the wall and the trapped air can account for. Your job is forensic accounting with H2O."
          },
          {
            "type": "h",
            "text": "The analogy: a pressure test is a balloon at a birthday party"
          },
          {
            "type": "p",
            "text": "Picture blowing up a long party balloon. First, your early breaths do almost nothing you can feel: the rubber is just unkinking and stretching into shape. That is initial expansion. This is exactly why the GWCL SOP makes you top up the HDPE main hourly for 3 hours and wait about 4 hours before the real test begins, the plastic is still creeping outward like balloon rubber finding its shape. Only once the rubber is taut does each extra breath build real pressure, and only then can you feel a slow leak: if you pinch the neck and the balloon sags over a minute, there is a pinhole. HDPE behaves like that balloon; ductile iron and steel behave like a glass bottle, taut from the first breath, no creep to wait out."
          },
          {
            "type": "callout",
            "label": "Why HDPE is special",
            "text": "HDPE is viscoelastic, part spring, part putty. Under sustained pressure it keeps slowly expanding (creep), so it absorbs test water for hours even when bone-dry of leaks. That is why HDPE allows a permissible pressure DROP during the hold, while rigid mains expect a near-flat gauge. Mistake the creep for a leak and you will condemn a perfect pipe; mistake a leak for creep and you will bury a defect."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "The GWCL hydrostatic test, end to end",
              "caption": "Each step exists to remove one source of false readings before the honest hold begins.",
              "steps": [
                {
                  "label": "Cure & anchor",
                  "sub": "Thrust blocks and anchors fully cured to design before any pressure"
                },
                {
                  "label": "Fill slowly",
                  "sub": "Admit water from the lowest point so air is pushed ahead, uphill"
                },
                {
                  "label": "Bleed air",
                  "sub": "Open air valves / high points until only water escapes"
                },
                {
                  "label": "Pump to 1.5x",
                  "sub": "Raise to test pressure at the lowest point, gauge connected there"
                },
                {
                  "label": "Top-up 3 hrs",
                  "sub": "Add water hourly to hold pressure while HDPE expands"
                },
                {
                  "label": "Settle ~4 hrs",
                  "sub": "Initial expansion complete; creep slows to a trickle"
                },
                {
                  "label": "Hold & watch",
                  "sub": "Stop adding water; record gauge vs time for the test period"
                },
                {
                  "label": "Judge",
                  "sub": "Compare make-up water / pressure drop against allowable; pass or find the leak"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Why the gauge goes at the LOWEST point"
          },
          {
            "type": "p",
            "text": "Water has weight. A column of water 10 metres tall adds about 1 bar of pressure at its base purely from gravity, this is static head. In a pipeline that runs up and down hills, the pressure is never the same everywhere: the lowest point always feels the most. If you set your test pressure by a gauge at a high point, the low point could be sitting at a far higher pressure than you intended, possibly past the pipe's limit. So GWCL connects the pump and gauge at the lowest point, the worst-case location, guaranteeing no part of the main is ever overstressed and that the most pressure-loaded joint is the one you are watching."
          },
          {
            "type": "svg",
            "title": "Static head: why the low point feels the most pressure",
            "caption": "The same test, two gauges. Gravity adds head down the slope, so the low-point gauge always reads higher. Set the test there.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"pressure-3-11-pressure-water1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Static head along a sloping main</text><path d=\"M 80 90 L 360 90 L 680 250\" fill=\"none\" stroke=\"#9AA3AE\" stroke-width=\"22\" stroke-linecap=\"round\"/><path d=\"M 80 90 L 360 90 L 680 250\" fill=\"none\" stroke=\"url(#pressure-3-11-pressure-water1)\" stroke-width=\"14\" stroke-linecap=\"round\"/><circle cx=\"360\" cy=\"90\" r=\"6\" fill=\"#1B3A5C\"/><circle cx=\"680\" cy=\"250\" r=\"6\" fill=\"#1B3A5C\"/><line x1=\"360\" y1=\"90\" x2=\"360\" y2=\"250\" stroke=\"#9AA3AE\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"680\" y1=\"250\" x2=\"360\" y2=\"250\" stroke=\"#9AA3AE\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"500\" y=\"245\" font-size=\"12\" fill=\"#5A6470\">elevation drop = head h</text><g><rect x=\"300\" y=\"40\" width=\"120\" height=\"40\" rx=\"6\" fill=\"#fff\" stroke=\"#2C7A4B\"/><text x=\"360\" y=\"58\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\" text-anchor=\"middle\">HIGH gauge</text><text x=\"360\" y=\"73\" font-size=\"12\" fill=\"#2C7A4B\" text-anchor=\"middle\">reads LOWER</text></g><g><rect x=\"610\" y=\"265\" width=\"130\" height=\"42\" rx=\"6\" fill=\"#fff\" stroke=\"#C0392B\"/><text x=\"675\" y=\"284\" font-size=\"12\" font-weight=\"700\" fill=\"#C0392B\" text-anchor=\"middle\">LOW gauge</text><text x=\"675\" y=\"299\" font-size=\"12\" fill=\"#C0392B\" text-anchor=\"middle\">reads HIGHER (+h)</text></g><text x=\"95\" y=\"80\" font-size=\"12\" fill=\"#5A6470\">test pump + gauge here</text><text x=\"110\" y=\"315\" font-size=\"13\" fill=\"#1B3A5C\" font-weight=\"700\">Rule: 10 m of vertical drop adds about 1 bar. Always test from the LOWEST point.</text>"
          },
          {
            "type": "svg",
            "title": "Three reasons the gauge falls, and how to tell them apart",
            "caption": "Make-up water can vanish into a leak, into trapped air, or into the stretching wall. Same symptom, different cures.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"pressure-3-12-pressure-w2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Where does the make-up water go?</text><g><rect x=\"40\" y=\"70\" width=\"210\" height=\"210\" rx=\"10\" fill=\"#fff\" stroke=\"#C0392B\" stroke-width=\"1.5\"/><text x=\"145\" y=\"96\" font-size=\"14\" font-weight=\"700\" fill=\"#C0392B\" text-anchor=\"middle\">1. LEAK</text><rect x=\"70\" y=\"120\" width=\"150\" height=\"34\" rx=\"6\" fill=\"url(#pressure-3-12-pressure-w2)\"/><path d=\"M 145 154 L 140 180 L 150 180 Z\" fill=\"#2980B9\"/><circle cx=\"145\" cy=\"195\" r=\"3\" fill=\"#2980B9\"/><circle cx=\"145\" cy=\"210\" r=\"3\" fill=\"#2980B9\"/><text x=\"145\" y=\"245\" font-size=\"12\" fill=\"#5A6470\" text-anchor=\"middle\">never settles;</text><text x=\"145\" y=\"262\" font-size=\"12\" fill=\"#5A6470\" text-anchor=\"middle\">wet ground, steady loss</text></g><g><rect x=\"275\" y=\"70\" width=\"210\" height=\"210\" rx=\"10\" fill=\"#fff\" stroke=\"#E1A100\" stroke-width=\"1.5\"/><text x=\"380\" y=\"96\" font-size=\"14\" font-weight=\"700\" fill=\"#B8860B\" text-anchor=\"middle\">2. TRAPPED AIR</text><rect x=\"305\" y=\"120\" width=\"150\" height=\"60\" rx=\"6\" fill=\"url(#pressure-3-12-pressure-w2)\"/><ellipse cx=\"380\" cy=\"132\" rx=\"30\" ry=\"10\" fill=\"#EAF2F8\" stroke=\"#9AA3AE\"/><text x=\"380\" y=\"136\" font-size=\"10\" fill=\"#5A6470\" text-anchor=\"middle\">air</text><text x=\"380\" y=\"210\" font-size=\"12\" fill=\"#5A6470\" text-anchor=\"middle\">spongy gauge,</text><text x=\"380\" y=\"227\" font-size=\"12\" fill=\"#5A6470\" text-anchor=\"middle\">big swings, slow to build</text><text x=\"380\" y=\"258\" font-size=\"12\" fill=\"#2C7A4B\" text-anchor=\"middle\">cure: bleed again</text></g><g><rect x=\"510\" y=\"70\" width=\"210\" height=\"210\" rx=\"10\" fill=\"#fff\" stroke=\"#2C7A4B\" stroke-width=\"1.5\"/><text x=\"615\" y=\"96\" font-size=\"14\" font-weight=\"700\" fill=\"#2C7A4B\" text-anchor=\"middle\">3. WALL CREEP</text><rect x=\"540\" y=\"120\" width=\"150\" height=\"40\" rx=\"6\" fill=\"url(#pressure-3-12-pressure-w2)\"/><path d=\"M 540 120 Q 615 108 690 120\" fill=\"none\" stroke=\"#2C7A4B\" stroke-dasharray=\"4 3\"/><path d=\"M 540 160 Q 615 172 690 160\" fill=\"none\" stroke=\"#2C7A4B\" stroke-dasharray=\"4 3\"/><text x=\"615\" y=\"205\" font-size=\"12\" fill=\"#5A6470\" text-anchor=\"middle\">HDPE only;</text><text x=\"615\" y=\"222\" font-size=\"12\" fill=\"#5A6470\" text-anchor=\"middle\">drop slows over hours</text><text x=\"615\" y=\"253\" font-size=\"12\" fill=\"#2C7A4B\" text-anchor=\"middle\">cure: wait it out</text></g>"
          },
          {
            "type": "h",
            "text": "Exhaustive checklist: everything that must be true before you pump"
          },
          {
            "type": "points",
            "title": "Pre-test verification (every item is a real failure mode)",
            "items": [
              "Thrust blocks and pipe anchors are fully cured to design strength, an uncured block can blow out and turn the test into a missile launch.",
              "The test section is isolated with end caps, blank flanges or closed valves rated above the test pressure, never trust an in-line valve disc alone to hold full test pressure.",
              "Calibrated pressure gauge connected at the LOWEST point, with a calibration certificate in date; an uncalibrated gauge invalidates the entire test.",
              "Air valves fitted and open at every high point, plus washouts at low points for draining; you cannot bleed air you have no outlet for.",
              "Pipeline filled SLOWLY from the lowest point so water rises and pushes air ahead of it toward the high-point vents.",
              "All trapped air bled until clean, bubble-free water flows from every vent, air is the single biggest cause of a failed or dangerous test.",
              "Joints, fittings and valve flanges left exposed (not yet backfilled) where practical so a weep can be seen, though GWCL tests HDPE inside the trench with the barrel covered for restraint.",
              "Concrete and asphalt reinstatement deferred until AFTER the test passes, so you never break new pavement to chase a leak.",
              "Test water is clean and, ideally, the same temperature as the ground, temperature swings change pressure on their own.",
              "Barricades, warning signs and an exclusion zone set per GWCL safety regulations, stored energy in a pressurised main is genuinely dangerous.",
              "Test pressure target calculated as 1.5x the design (working) pressure, referenced to the lowest point, and confirmed within the pipe and fittings rating.",
              "A measuring vessel or metered make-up line ready so the quantity of water added can be recorded, not guessed."
            ]
          },
          {
            "type": "h",
            "text": "Decision matrix: reading the gauge during the hold"
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Diagnose the hold: symptom to cause to action",
              "caption": "Four needle behaviours, four verdicts. Memorise this and you can run a test from the gauge alone.",
              "columns": [
                {
                  "head": "Needle steady, no make-up",
                  "items": [
                    "Cause: sound, air-free pipe",
                    "Meaning: system is balanced",
                    "Action: PASS, record and depressurise",
                    "Confidence: high"
                  ]
                },
                {
                  "head": "Slow drop, make-up small & shrinking",
                  "items": [
                    "Cause: HDPE creep / residual expansion",
                    "Meaning: viscoelastic, not a leak",
                    "Action: keep holding, drop should taper",
                    "Confidence: HDPE only, watch the trend"
                  ]
                },
                {
                  "head": "Drop steady, make-up constant",
                  "items": [
                    "Cause: a real leak",
                    "Meaning: water leaving at a fixed rate",
                    "Action: FAIL, locate and repair, retest",
                    "Confidence: high if drop will not taper"
                  ]
                },
                {
                  "head": "Wild swings, spongy feel",
                  "items": [
                    "Cause: trapped air still in the main",
                    "Meaning: test is invalid, not failed",
                    "Action: depressurise, re-bleed, refill, restart",
                    "Confidence: re-bleed before judging"
                  ]
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "The numbers the SOP leaves out — international acceptance criteria"
          },
          {
            "type": "p",
            "text": "The GWCL SOP tells you to test; the international standards tell you exactly how hard and how long. Deep research across AWWA, European and HDPE-industry specifications gives the quantitative backbone every test should be judged against."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Acceptance criteria by standard",
              "caption": "Use the strictest criterion that applies to your pipe material and contract.",
              "columns": [
                {
                  "head": "AWWA C600/C605",
                  "items": [
                    "Test at 1.5× working pressure (lowest point)",
                    "Minimum 150 psi (~10.3 bar)",
                    "Hold ≥ 2 continuous hours",
                    "Pressure may not drop >5 psi during hold",
                    "Make-up water within tabulated allowance"
                  ]
                },
                {
                  "head": "BS EN 805 (Europe)",
                  "items": [
                    "STP = MDP + 1 bar (surge calculated)",
                    "or min(MDP × 1.5, MDP + 5 bar)",
                    "Preliminary + main test phases",
                    "Visual joint inspection during hold"
                  ]
                },
                {
                  "head": "HDPE (PPI / ASTM)",
                  "items": [
                    "1.25–1.5× design pressure rating",
                    "Rating of LOWEST-rated component governs",
                    "4-hour expansion phase before the test phase",
                    "Make-up allowance per pipe volume tables"
                  ]
                }
              ]
            }
          },
          {
            "type": "points",
            "title": "Three more rules from the standards",
            "items": [
              "Plastic creeps: BS EN 805 recommends a 12-hour stabilisation for HDPE before judging the test — the SOP's 3–4 h expansion phase is the floor, not the ceiling.",
              "Trapped air masks leaks: international practice adds an air-volume check — computed trapped air must stay under ~1.2% of the test section's volume or the result is invalid.",
              "Protect the valves: never operate a valve against a differential above its rated working pressure during the test (AWWA C600) — bypass or reduce first."
            ]
          },
          {
            "type": "callout",
            "label": "Field rule from the research",
            "text": "A passing test is not 'the gauge held' — it is the documented combination of correct test pressure for the material, a full continuous hold (≥2 h under AWWA), pressure loss inside the allowed band, and make-up water inside the tabulated allowance. Anything less is an opinion, not a test."
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario: a DN300 HDPE rising main on the Kpong line",
            "text": "A crew lays a 600 m DN300 PN10 HDPE rising main. Design working pressure is 10 bar, so the test pressure is 1.5 x 10 = 15 bar, set at the lowest point where the pump and calibrated gauge are connected. The crew fills from the low washout, bleeds air at two high points until water runs clear, then pumps to 15 bar. Over the first 3 hours they top up hourly: 18 litres, then 11, then 6, the shrinking top-ups are textbook creep, the balloon finding its shape. After the 4-hour settling window they stop adding water and start the hold. The gauge slips from 15.0 to 14.6 bar in the first hour, then to 14.45, then 14.4, the drop is tapering, classic viscoelastic behaviour, and the trench stays dry. Verdict: PASS. Contrast a second section where the gauge falls a steady 0.5 bar every hour with no sign of tapering and a damp patch appears over a buried joint: constant-rate loss plus visible water equals a real leak. That section fails, the joint is excavated and remade, and only then is it retested. Note what GWCL does NOT do here: no concrete or asphalt is reinstated until both sections pass, so no new pavement is ever broken to chase the leak."
          },
          {
            "type": "exercise",
            "prompt": "A DN200 PN16 ductile iron main (design pressure 16 bar) is tested. The gauge is set at a high point of the route by mistake. The true low point sits 18 m below that gauge. When the gauge reads the intended 24 bar test pressure (1.5 x 16), what is the approximate pressure at the low point, and why is this dangerous?",
            "answer": "Static head adds about 1 bar per 10 m of drop, so 18 m adds roughly 1.8 bar. The low point sits at about 24 + 1.8 = 25.8 bar. This is dangerous because the pipe, fittings and joints at the low point are being stressed about 1.8 bar beyond the intended 24 bar test, eating into the safety margin above the 16 bar rating, and because you are unknowingly watching the WRONG, lower-stressed location. The fix is exactly what the SOP requires: connect the pump and gauge at the LOWEST point so the worst-case location is the one you set and watch."
          },
          {
            "type": "callout",
            "label": "Remember",
            "text": "1.5x design pressure is the near-universal hydrostatic factor in water practice, high enough to expose weak joints and marginal pipe, low enough to stay well below the pipe's burst and well inside its working-pressure rating. It is a margin, not a stress test to destruction."
          }
        ],
        "sources": [
          {
            "title": "AWWA Manual M55, PE Pipe — Design and Installation (field hydrostatic testing of HDPE, expansion/creep allowance)"
          },
          {
            "title": "AWWA Manual M41, Ductile-Iron Pipe and Fittings (hydrostatic test pressure and leakage criteria)"
          },
          {
            "title": "AWWA Standard C600, Installation of Ductile-Iron Mains and Their Appurtenances (test pressure 1.5x working pressure, duration, allowable leakage)"
          },
          {
            "title": "AWWA Manual M23, PVC Pipe — Design and Installation (pressure testing and air-removal practice)"
          },
          {
            "title": "Plastics Pipe Institute (PPI) Handbook of Polyethylene Pipe, 2nd ed. (viscoelastic behaviour and field leak testing of PE)"
          },
          {
            "title": "ANSI/AWWA C600 & C605 — Installation of Ductile-Iron / PVC Mains (hydrostatic testing)",
            "author": "AWWA",
            "note": "1.5× working pressure, 150 psi minimum, 2-hour hold"
          },
          {
            "title": "BS EN 805 — Water supply: requirements for systems and components outside buildings",
            "author": "CEN",
            "note": "STP = MDP+1 bar or min(1.5×MDP, MDP+5 bar)"
          },
          {
            "title": "PPI Handbook of Polyethylene Pipe, ch. 2 (hydrostatic testing of HDPE)",
            "author": "Plastics Pipe Institute",
            "note": "1.25–1.5× DR rating; 4-h expansion phase"
          }
        ]
      },
      {
        "tier": 4,
        "title": "Connections & Mastery",
        "minutes": 10,
        "buildsOn": "Deep Dive",
        "recap": "You can now explain the physics of a hold (incompressibility, hoop stress, static head), tell creep from a leak from trapped air, and run a GWCL HDPE test from cure through judgement.",
        "teaser": "Now zoom out: pressure testing is one link in a chain that runs from the trench to the tap. See how it locks into every other GWCL procedure, then lock the whole thing into memory with a pocket card.",
        "blocks": [
          {
            "type": "h",
            "text": "How pressure testing connects to every other GWCL procedure"
          },
          {
            "type": "points",
            "title": "The chain from trench to tap",
            "items": [
              "Pipe Laying: the bedding, jointing and thrust blocks you build are exactly what the test validates, a test is the laying crew's report card, and uncured anchors are the test's number-one safety hazard.",
              "Valves & Hydrants: valves isolate the test section and air valves bleed the air, the same fittings you pressure-test are the ones that make the test possible, and a leaking test-end valve can masquerade as a pipe leak.",
              "Bursts: a burst is a pressure test that failed in service, every weak joint you catch on the bench at 1.5x is one that will not blow out at 1.0x under a transient surge years later.",
              "Disinfection: pressure testing comes FIRST, you prove the main is watertight, then you chlorinate and flush, no point disinfecting water that is about to leak into the ground.",
              "Flushing: the controlled fill and air-bleed of a test rehearses the flushing flow paths, and both rely on the same washouts and hydrants placed during laying.",
              "New Service Connections: a service tapped into a main that passed its test inherits a proven, watertight backbone, connections made before testing risk being disturbed by a later repair.",
              "Metering: a watertight, tested network means the water that enters a district is the water that reaches meters, tested mains cut the non-revenue water gap between bulk and customer meters.",
              "Surface Reinstatement: the SOP defers concrete and asphalt until the test passes, so reinstatement is the reward for a watertight main, never broken open to chase a leak."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "timeline",
              "title": "Where the test sits in the commissioning sequence",
              "caption": "Pressure testing is the gate: nothing downstream happens until the main holds.",
              "items": [
                {
                  "label": "Lay & joint",
                  "sub": "Bedding, pipe, joints, thrust blocks",
                  "when": "Build"
                },
                {
                  "label": "Cure",
                  "sub": "Anchors reach design strength",
                  "when": "Wait"
                },
                {
                  "label": "Fill & bleed",
                  "sub": "Low-point fill, high-point air release",
                  "when": "Prep"
                },
                {
                  "label": "PRESSURE TEST",
                  "sub": "1.5x design, hold, judge",
                  "when": "Gate"
                },
                {
                  "label": "Disinfect",
                  "sub": "Chlorinate per SOP",
                  "when": "Clean"
                },
                {
                  "label": "Flush",
                  "sub": "Clear and sample to standard",
                  "when": "Clear"
                },
                {
                  "label": "Reinstate",
                  "sub": "Concrete / asphalt restored",
                  "when": "Close"
                },
                {
                  "label": "Connect & meter",
                  "sub": "Services tapped, meters set",
                  "when": "Serve"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Pocket cheat-sheet: the pressure test on one card"
          },
          {
            "type": "steps",
            "title": "Run it in order, every time",
            "items": [
              "CURE: confirm thrust blocks and anchors are at design strength, no pressure before cure.",
              "ISOLATE: cap or valve-off the section with end restraint rated above test pressure.",
              "GAUGE LOW: connect calibrated pump and gauge at the LOWEST point.",
              "FILL LOW: admit water slowly from the bottom so air is pushed up and out.",
              "BLEED HIGH: vent every high point until clean, bubble-free water flows.",
              "PUMP TO 1.5x: raise to 1.5 x design pressure at the low point.",
              "TOP-UP 3 HRS: add water hourly for 3 hours; record each amount (HDPE expansion).",
              "SETTLE ~4 HRS: let initial expansion finish before the real hold.",
              "HOLD & RECORD: stop adding water; log gauge vs time for the test period.",
              "JUDGE: steady = pass; tapering drop on HDPE = creep, keep holding; constant drop + wet ground = leak, fail and repair; wild swings = air, re-bleed and restart.",
              "REINSTATE LAST: only after a pass, restore concrete and asphalt; barricade until cured."
            ]
          },
          {
            "type": "callout",
            "label": "Three numbers to never forget",
            "text": "1.5 = test pressure as a multiple of design pressure. 10 m ≈ 1 bar = static head per vertical drop (set the gauge LOW). ~4 hours = the HDPE settling window before the honest hold begins."
          },
          {
            "type": "exercise",
            "prompt": "Your crew wants to pour the road reinstatement on Monday morning so the street reopens fast, but the pressure test is only scheduled for Monday afternoon. Why does the GWCL SOP forbid this order, and what is the correct sequence?",
            "answer": "Reinstatement of concrete and asphalt must come AFTER a successful pressure test. If you pave first and the test then fails, you have to break open brand-new pavement to reach and repair the leak, wasting the reinstatement, delaying reopening, and damaging fresh work. The correct sequence is: complete laying and curing, run and pass the pressure test, then reinstate the surface and barricade it until the concrete cures. Restore disturbed ground to original condition, but hold the hard pavement until the main has proven watertight."
          },
          {
            "type": "exercise",
            "prompt": "During an HDPE test the gauge drops 0.4 bar in the first hour, 0.25 in the second, and 0.15 in the third, and the trench is bone dry. A colleague says 'it keeps dropping, fail it.' Is he right? Explain using the deep-dive physics.",
            "answer": "He is wrong. The drop is shrinking each hour (0.4, then 0.25, then 0.15) and the trench is dry, this is the signature of viscoelastic creep, not a leak. HDPE is part spring, part putty, so under sustained pressure the wall keeps slowly expanding and absorbing water, but the rate tapers off as the initial expansion completes. A real leak loses water at a roughly CONSTANT rate that does not taper, and usually shows wet ground. The correct call is to keep holding and confirm the drop continues to flatten toward the allowable limit, then pass it. Condemning this pipe would bury a perfectly sound main."
          },
          {
            "type": "callout",
            "label": "Mastery check",
            "text": "If you can stand at a gauge, watch the needle for ten minutes, and say out loud WHY it is moving, creep, leak, air or simply balanced, and what each verdict demands of you, you have mastered pressure testing. The needle is no longer a mystery; it is a sentence you can read."
          }
        ],
        "sources": []
      }
    ]
  },
  {
    "id": "disinfection",
    "name": "Disinfection & Recommissioning",
    "summary": "Restoring the potable barrier after any pipe is opened, repaired or laid.",
    "cards": [
      {
        "q": "What dosage of disinfectant does the GWCL SOP require when chlorinating a new or repaired main?",
        "a": "A dosage of 50 mg/L of available chlorine, calculated from the full carrying capacity (volume) of the pipeline."
      },
      {
        "q": "How long must the chlorinated water sit in the pipeline (contact time) before testing?",
        "a": "24 hours of contact time. A second 24-hour hold follows for the final bacteriological, pH, turbidity and residual chlorine sampling."
      },
      {
        "q": "What is the acceptable final residual chlorine range before a main is put into service?",
        "a": "Between 0.2 and 1.0 mg/L. Below 0.2 the barrier is too weak; above 1.0 the main must be flushed and refilled until it falls inside the range."
      },
      {
        "q": "Per the GWCL SOP, what triggers an immediate drain-and-refill during the disinfection sequence?",
        "a": "If the residual chlorine value after the first 24-hour hold exceeds 10 mg/L, the pipeline is drained and refilled before continuing."
      },
      {
        "q": "Why is the pipe filled to only HALF capacity before the disinfectant is dosed, then refilled to full bore?",
        "a": "Half-filling lets the dissolved chlorine solution disperse, and the inlet valve is closed to stop back-flow; refilling to full bore then carries the chlorine through the whole bore and eliminates air pockets so every wetted surface contacts disinfectant."
      },
      {
        "q": "Before laying or repair, what three preparatory steps does the SOP require?",
        "a": "Close all valves on the mains, fill the mains to full bore to eliminate air pockets after laying/repair, and flush at 0.8 m/s for 15 minutes to purge dirt and debris."
      },
      {
        "q": "What flushing velocity and duration does GWCL specify to scour a line of dirt and debris?",
        "a": "0.8 m/s velocity for 15 minutes. This shear is enough to lift loose sediment, scale and construction debris and carry them out of the bore."
      },
      {
        "q": "Which parameters are tested in the FINAL sample before recommissioning?",
        "a": "Bacteriological (coliform) analysis, pH, turbidity and residual chlorine, taken after the second 24-hour hold."
      },
      {
        "q": "What is the maximum permitted total test time and at what pressure, per the SOP note?",
        "a": "Under no circumstances shall total time under test exceed 8 hours at 1.5 times the system pressure rating; if not complete, the section relaxes for 8 hours before the next test sequence."
      },
      {
        "q": "What is the maximum section length for pressure testing, and why is air testing discouraged?",
        "a": "Pressure testing is done in sections not exceeding 500 m. Air testing in water pipelines is not recommended because the stored energy demands additional safety precautions."
      },
      {
        "q": "Why must the residual be re-tested after a high-chlorine flush, rather than just putting the main in service?",
        "a": "Flushing a 10 mg/L+ main with fresh drinking water may overshoot or undershoot the 0.2-1.0 mg/L target, so the residual test is repeated to confirm the value lands inside the service range before the main is commissioned."
      },
      {
        "q": "What three classes of pipework does this GWCL disinfection standard apply to?",
        "a": "New mains, repaired pipes (post-burst repair), and water reservoirs."
      }
    ],
    "digests": [
      {
        "tier": 1,
        "title": "The Gist",
        "minutes": 2,
        "buildsOn": "",
        "recap": "",
        "teaser": "The moment a pipe is cut, the potable barrier is broken. Disinfection is how you rebuild it before water reaches a single tap.",
        "blocks": [
          {
            "type": "lead",
            "text": "Every time a main is opened, laid or repaired, you have momentarily broken the barrier that keeps Accra's drinking water safe; disinfection and recommissioning is the disciplined ritual that closes it again."
          },
          {
            "type": "points",
            "title": "What to hold in your head",
            "items": [
              "Dose to 50 mg/L. Calculate the pipe volume first, weigh the disinfectant to hit 50 mg/L of chlorine across that whole volume, then hold it.",
              "Hold for 24 hours. Chlorine needs contact time to kill organisms and oxidise the biofilm and debris on the new pipe wall.",
              "Hand the main over only inside 0.2-1.0 mg/L residual. Too low means a weak barrier; too high means undrinkable water that must be flushed and re-tested.",
              "Prove it with a final lab sample. Bacteriological, pH, turbidity and residual chlorine all pass before the main carries supply.",
              "Flush first, flush hard. 0.8 m/s for 15 minutes scours out dirt and debris so chlorine isn't wasted fighting mud instead of microbes.",
              "Applies to new mains, post-burst repairs and reservoirs alike. A 30-minute repair on a burst still demands the full disinfection discipline."
            ]
          }
        ],
        "sources": []
      },
      {
        "tier": 2,
        "title": "Core Mechanics",
        "minutes": 9,
        "buildsOn": "The Gist",
        "recap": "You know the headline: dose to 50 mg/L, hold 24 hours, hand over inside 0.2-1.0 mg/L, and prove it with a lab sample.",
        "teaser": "Now we walk the full GWCL sequence end to end - the arithmetic of dosing, why the pipe is half-filled then topped to full bore, and what every residual reading is telling you.",
        "blocks": [
          {
            "type": "p",
            "text": "Think of a freshly laid or just-repaired main as a hotel room between guests. The previous occupant (the trench, the repair crew's hands, the open ground, the standing rainwater) has left the room contaminated. You cannot let the next guest - drinking water bound for a consumer's kettle - move in until the room has been cleaned, fumigated, aired out and inspected. Disinfection is the fumigation; flushing is the cleaning; the residual chlorine test is the inspector's white glove; and the bacteriological result is the certificate that lets you re-let the room."
          },
          {
            "type": "h",
            "text": "Step 1 - Clean before you disinfect"
          },
          {
            "type": "p",
            "text": "Chlorine is greedy: it reacts with anything organic or oxidisable. If you dose a pipe still full of trench mud, jointing lubricant and pipe scale, that debris soaks up your chlorine (the 'chlorine demand') and almost none is left to kill the microbes that matter. So the SOP starts by closing all valves, filling the main to full bore to push out air pockets, and flushing at 0.8 m/s for 15 minutes. That velocity is the floor at which water moves fast enough to scour loose sediment off the pipe wall and carry it out of the line rather than letting it settle."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "The GWCL disinfection & recommissioning sequence",
              "caption": "Each gate must pass before the next begins. The two 24-hour holds are non-negotiable contact windows.",
              "steps": [
                {
                  "label": "Close valves, full-bore fill, flush 0.8 m/s / 15 min",
                  "sub": "Purge dirt & debris; kill chlorine demand"
                },
                {
                  "label": "Calculate pipe volume",
                  "sub": "Decide how much disinfectant to weigh"
                },
                {
                  "label": "Dissolve disinfectant, fill to half capacity",
                  "sub": "Close inlet valve to stop back-flow"
                },
                {
                  "label": "Dose chlorine, refill to full bore",
                  "sub": "Carry chlorine through whole bore"
                },
                {
                  "label": "Initial residual test, then hold 24 hr",
                  "sub": "Contact time does the killing"
                },
                {
                  "label": "Residual test: >10 mg/L? drain & refill",
                  "sub": "Otherwise sample for bac/pH/turbidity/residual"
                },
                {
                  "label": "Hold 24 hr, final lab sample",
                  "sub": "Bacteriological, pH, turbidity, residual Cl"
                },
                {
                  "label": "Residual 0.2-1.0 mg/L -> into service",
                  "sub": ">1.0 mg/L -> flush, refill, re-test"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Step 2 - Get the dose right: it starts with volume"
          },
          {
            "type": "p",
            "text": "You cannot weigh out disinfectant until you know how much water the pipe holds, because dose is concentration, and concentration is mass divided by volume. Volume of a circular pipe is the cross-sectional area times the length: V = pi/4 x D-squared x L. Once you know the litres the main will hold, the chemical mass for a 50 mg/L dose is simply 50 mg multiplied by every litre - allowing for the strength of the product you actually have on the shelf, since calcium hypochlorite is only about 65-70% available chlorine, not pure."
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario - dosing a 300 mm repair section",
            "text": "A burst is repaired on a 300 mm (0.30 m) main over a 250 m isolated section. Volume = pi/4 x 0.30^2 x 250 = 0.0785 x 0.09... let's compute cleanly: 0.7854 x 0.09 = 0.0707 m^2 cross-section x 250 m = 17.67 m^3 = 17,670 litres. For a 50 mg/L dose you need 50 mg x 17,670 L = 883,500 mg = 0.88 kg of pure available chlorine. Using HTH calcium hypochlorite at 65% strength, weigh out 0.88 / 0.65 = 1.36 kg of product. Dissolve it fully in water first - never tip dry granules into the main - then dose as the SOP directs."
          },
          {
            "type": "svg",
            "title": "Half-fill, dose, then top to full bore - why the two-stage fill",
            "caption": "Closing the inlet valve before dosing stops chlorinated water surging back into the live network; refilling to full bore drives chlorine across every wetted surface and crushes out air pockets where microbes hide.",
            "viewBox": "0 0 760 340",
            "body": "<rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><defs><linearGradient id=\"disinfection-2-7-disinfection-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><linearGradient id=\"disinfection-2-7-disinfection-chlor\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2C7A4B\"/><stop offset=\"1\" stop-color=\"#0E6E6B\"/></linearGradient></defs><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Two-stage fill of the test section</text><text x=\"24\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\">1. Fill to HALF, close inlet valve</text><rect x=\"24\" y=\"78\" width=\"320\" height=\"54\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#9AA3AE\"/><rect x=\"24\" y=\"105\" width=\"320\" height=\"27\" rx=\"0\" fill=\"url(#disinfection-2-7-disinfection-water)\"/><line x1=\"24\" y1=\"105\" x2=\"344\" y2=\"105\" stroke=\"#E0E6ED\" stroke-dasharray=\"4 3\"/><rect x=\"12\" y=\"78\" width=\"14\" height=\"54\" fill=\"#C0392B\"/><text x=\"30\" y=\"152\" font-size=\"11\" fill=\"#9AA3AE\">inlet valve shut (red) = no back-flow to live main</text><text x=\"360\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\">2. Dose dissolved chlorine</text><rect x=\"360\" y=\"78\" width=\"360\" height=\"54\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#9AA3AE\"/><rect x=\"360\" y=\"105\" width=\"360\" height=\"27\" fill=\"url(#disinfection-2-7-disinfection-chlor)\"/><circle cx=\"430\" cy=\"95\" r=\"6\" fill=\"#2C7A4B\"/><circle cx=\"500\" cy=\"90\" r=\"5\" fill=\"#2C7A4B\"/><circle cx=\"575\" cy=\"96\" r=\"6\" fill=\"#2C7A4B\"/><text x=\"360\" y=\"152\" font-size=\"11\" fill=\"#9AA3AE\">chlorine solution disperses into the standing water</text><text x=\"24\" y=\"198\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\">3. Refill to FULL BORE - chlorine reaches every surface, air pockets pushed out</text><rect x=\"24\" y=\"212\" width=\"696\" height=\"60\" rx=\"10\" fill=\"#FFFFFF\" stroke=\"#9AA3AE\"/><rect x=\"24\" y=\"212\" width=\"696\" height=\"60\" rx=\"10\" fill=\"url(#disinfection-2-7-disinfection-chlor)\" opacity=\"0.92\"/><g fill=\"#FFFFFF\" opacity=\"0.85\"><circle cx=\"90\" cy=\"242\" r=\"5\"/><circle cx=\"190\" cy=\"235\" r=\"4\"/><circle cx=\"300\" cy=\"248\" r=\"5\"/><circle cx=\"430\" cy=\"236\" r=\"4\"/><circle cx=\"560\" cy=\"246\" r=\"5\"/><circle cx=\"660\" cy=\"238\" r=\"4\"/></g><text x=\"372\" y=\"248\" font-size=\"15\" font-weight=\"700\" fill=\"#FFFFFF\" text-anchor=\"middle\">50 mg/L across full bore - hold 24 h</text><path d=\"M30 300 H714\" stroke=\"#2980B9\" stroke-width=\"2\" marker-end=\"url(#disinfection-2-7-disinfection-arrow)\"/><defs><marker id=\"disinfection-2-7-disinfection-arrow\" markerWidth=\"10\" markerHeight=\"10\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#2980B9\"/></marker></defs><text x=\"30\" y=\"320\" font-size=\"11\" fill=\"#1B3A5C\">flow direction once dosing complete</text>"
          },
          {
            "type": "h",
            "text": "Step 3 - Hold, read the residual, and interpret it"
          },
          {
            "type": "p",
            "text": "After the main is at full bore with chlorine, take an initial residual reading, then leave it undisturbed for 24 hours. The residual you measure afterward is a confession from the pipe. If it has barely dropped, the pipe was clean and the dose held. If it has plunged, the pipe ate your chlorine - there was more demand (debris, biofilm) than you cleaned out, and you may need to re-dose. If it reads above 10 mg/L the SOP has you drain and refill, because that is far too aggressive to walk toward a 1.0 mg/L handover. After a second 24-hour hold you take the decisive sample for bacteriological, pH, turbidity and residual chlorine analysis."
          },
          {
            "type": "steps",
            "title": "The residual decision rule at handover",
            "items": [
              "Final residual lands between 0.2 and 1.0 mg/L -> the barrier is proven and the bac sample is clean -> put the main into service.",
              "Final residual above 1.0 mg/L -> flush the line and refill with fresh drinking water -> repeat the residual test until it falls inside 0.2-1.0 mg/L, then commission.",
              "Residual above 10 mg/L during the hold -> drain and refill immediately; do not try to walk it down from there.",
              "Residual below 0.2 mg/L -> the barrier is too weak; treat as a failed disinfection and re-dose rather than commissioning."
            ]
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "The two thresholds protect two different people. The lower bound (0.2 mg/L) protects the consumer downstream - it guarantees a live chlorine barrier still travels with the water. The upper bound (1.0 mg/L) protects the consumer at the tap - it guarantees the water is palatable and safe to drink, not a mouthful of bleach. A main only passes when it satisfies both at once."
          },
          {
            "type": "p",
            "text": "Two safety notes bracket the whole exercise. Pressure testing is done in sections of no more than 500 m, and total time under test must never exceed 8 hours at 1.5 times the system pressure rating - if it cannot finish in that window, the section relaxes for 8 hours before the next attempt. And GWCL does not air-test water pipelines: compressed air stores enormous energy, and a failure during an air test is violent, so water is the test medium of choice."
          }
        ],
        "sources": []
      },
      {
        "tier": 3,
        "title": "Deep Dive",
        "minutes": 20,
        "buildsOn": "Core Mechanics",
        "recap": "You already know the GWCL sequence: depressurize after a passed pressure test, compute pipe volume, weigh chlorine for a 50 mg/L dose, half-fill, close the inlet valve to stop backflow, dose, top up to full bore, hold 24 hours, then sample for residual, pH, turbidity and bacteriology before commissioning between 0.2 and 1.0 mg/L.",
        "teaser": "Now we open the hood. Why 50 mg/L and not 5? Why does the chlorine quietly disappear while the pipe sits? Why does GWCL refuse to commission above 1.0 mg/L when the world says 4 mg/L is safe to drink? You will leave able to defend every number on a GWCL disinfection sheet from first principles.",
        "blocks": [
          {
            "type": "lead",
            "text": "Disinfection is not 'adding chlorine to water' — it is winning a chemical race between a fixed dose of oxidant and everything inside a new pipe that wants to eat it, and only the survivor reaches the consumer."
          },
          {
            "type": "p",
            "text": "When you dissolve calcium hypochlorite or pour sodium hypochlorite into a freshly laid main, the chlorine does not sit politely waiting to kill bacteria. It immediately attacks three things at once: the biological targets (coliforms, the microbes the whole exercise is about), and two thieves — the chlorine demand of the pipe (jointing compound, pipe-wall residue, soil and grit that fell in during laying, biofilm, rust on a repaired cast-iron section) and any reducing chemicals in the fill water (iron, manganese, organic matter, ammonia). Every milligram the thieves consume is a milligram unavailable to disinfect."
          },
          {
            "type": "p",
            "text": "This is why the governing equation of disinfection is not a dose, it is a product. Microbial kill follows the CT principle: Concentration of free chlorine (mg/L) multiplied by Time of contact (minutes). A high concentration for a short time and a modest concentration for a long time can achieve the same kill. GWCL's SOP is a deliberate engineering choice on this curve: a heavy 50 mg/L slug paired with a long 24-hour (1440-minute) hold. The dose is set high precisely because the thieves will steal most of it, and the time is set long because the contact must survive the theft and still leave enough free chlorine to finish the microbes in every dead-leg, joint and high point of the line."
          },
          {
            "type": "h",
            "text": "First principles: where every number on the GWCL sheet comes from"
          },
          {
            "type": "points",
            "title": "The four quantities that govern the job",
            "items": [
              "VOLUME (litres) — the pipe's carrying capacity, V = (π/4) × D² × L. This is step one in the SOP because it converts a length of pipe into a mass of chemical. A 200 mm main holds about 31.4 litres per metre; a 300 mm main holds about 70.7 L/m. Get this wrong and the dose is wrong.",
              "DOSE (mg/L) — the target concentration of free chlorine you want in the standing water, 50 mg/L per GWCL. This is the 'starting wealth' before the thieves arrive. It is high because chlorine demand is unknown and you cannot afford to under-dose a buried pipe you cannot re-enter.",
              "MASS of chemical (grams) — what you actually weigh out. Mass of available chlorine = Dose × Volume. But hypochlorite is not pure chlorine, so you divide by its available-chlorine strength: HTH calcium hypochlorite is ~65–70% available chlorine, sodium hypochlorite is ~10–15%. This correction is the single most common GWCL field error.",
              "CONTACT TIME (hours) — 24 h in the GWCL SOP. Long enough for CT to be satisfied even after demand eats most of the dose, and long enough for chlorine to diffuse into every joint and air-free crevice.",
              "RESIDUAL (mg/L) — what survives the 24 hours. If it is still very high (GWCL: above 10 mg/L) the line was clean and the dose barely touched; if it has collapsed near zero the line was filthy and you must re-dose, because you cannot prove the microbes lost the race.",
              "COMMISSIONING WINDOW (mg/L) — 0.2 to 1.0 mg/L of free chlorine. Below 0.2 there is no protective residual to guard the water on its journey; above 1.0 it tastes and smells of bleach and consumers reject it. This is the only number on the sheet set by the consumer's tongue, not by chemistry."
            ]
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "The 50 mg/L dose and the 0.2–1.0 mg/L commissioning value are not in conflict — they are the two ends of the same process. You start rich (50) so that after demand is satisfied and the line is flushed, you can deliberately arrive poor (0.2–1.0), which is exactly the residual a healthy distribution network should carry. Disinfection is a controlled fall from 50 to under 1."
          },
          {
            "type": "callout",
            "label": "Analogy — the marketplace and the pickpockets",
            "text": "Picture sending a courier through Kaneshie market carrying 50 cedis (the dose) to pay one specific trader at the far end (kill the coliforms). The moment the courier enters, pickpockets — grit, biofilm, jointing residue, rust (the chlorine demand) — start lifting coins. If you sent only 5 cedis, the courier arrives broke and the trader is never paid; the microbes survive. So you send 50, knowing most will be stolen, and give the courier a full day (24-hour contact) to push through the whole market including the side-alleys (dead-legs and high points). At the far gate you check the courier's pocket: 10+ cedis left means the market was nearly empty of thieves — suspicious, re-check the line was actually full of dosed water. Near-zero left means the market was crawling and you cannot trust the trader got paid — re-dose. The target is to arrive with small change (0.2–1.0) — proof the courier got through with just enough to spare."
          },
          {
            "type": "h",
            "text": "The exhaustive picture: everything that consumes your chlorine"
          },
          {
            "type": "points",
            "title": "Chlorine demand — the full enumeration of thieves in a GWCL main",
            "items": [
              "Pipe-wall residue and manufacturing film — mould-release agents and dust on the inner wall of new PVC/PE pipe.",
              "Jointing and lubricant compounds — pipe lubricant on spigots and gaskets, solvent cement on uPVC.",
              "Construction debris — soil, sand and grit that entered open pipe ends during laying or a burst repair.",
              "Biofilm and slime — especially on a main returned from service or a repaired section that held stagnant water.",
              "Corrosion products — rust (ferrous iron) on cast-iron and steel mains and fittings; iron is a powerful chlorine scavenger.",
              "Reducing metals in the fill water — dissolved iron (Fe²⁺) and manganese (Mn²⁺) from the source.",
              "Ammonia and nitrogen compounds — convert free chlorine into weaker combined chlorine (chloramines), stealing oxidising power.",
              "Natural organic matter (NOM) — humic and fulvic substances in the source water react with chlorine and also form trihalomethane by-products.",
              "Sunlight and heat on stored solution — hypochlorite decomposes before it ever enters the pipe if mixed in an open drum in the sun.",
              "Air pockets at high points — undissolved zones where dosed water never reaches; the SOP's 'fill to full bore to eliminate air pockets' exists to defeat this thief."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Three disinfection methods and where GWCL's 'slug-and-hold' sits",
              "caption": "AWWA C651 recognises continuous-feed, slug and tablet methods. GWCL's SOP is a batch slug-and-soak: dose the standing volume, hold 24 h. Knowing the alternatives tells you when GWCL practice is ideal and when to adapt.",
              "columns": [
                {
                  "head": "Continuous-feed (AWWA C651)",
                  "items": [
                    "Chlorine fed steadily as the main is slowly filled",
                    "Target ≥25 mg/L free Cl held 24 h",
                    "Needs a metering injector and flow control",
                    "Best for long single runs being filled in one pass",
                    "Heavy on chemical for big diameters"
                  ]
                },
                {
                  "head": "Slug / batch (GWCL practice)",
                  "items": [
                    "A concentrated slug dosed into the standing pipe volume",
                    "GWCL target 50 mg/L, hold 24 h contact",
                    "Half-fill, close inlet, dose, top up to full bore",
                    "Simple kit: scale, drum, mixing — field-friendly",
                    "Ideal for GWCL repairs and finite main sections ≤500 m"
                  ]
                },
                {
                  "head": "Tablet method (AWWA C651)",
                  "items": [
                    "Calcium hypochlorite tablets fixed inside pipe at laying",
                    "Target 25–50 mg/L as pipe fills slowly (<0.3 m/s)",
                    "No mixing equipment; no preliminary flush",
                    "Only for short, small-diameter, dry-laid new pipe",
                    "Risky if pipe got wet — tablets dissolve unevenly"
                  ]
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "The decision matrix: reading the 24-hour residual"
          },
          {
            "type": "diagram",
            "spec": {
              "type": "matrix",
              "title": "What the residual chlorine result tells you to do next",
              "caption": "Plot the 24-hour residual (x) against your confidence the line was clean and air-free (y). The action quadrant follows directly from the GWCL SOP thresholds.",
              "axes": {
                "x": [
                  "Residual collapsed (<0.2 mg/L)",
                  "Residual very high (>10 mg/L)"
                ],
                "y": [
                  "Doubt line was full / air pockets likely",
                  "Confident line was full bore"
                ]
              },
              "items": [
                {
                  "label": "Re-dose: demand ate everything — line was dirty",
                  "x": 0.12,
                  "y": 0.78
                },
                {
                  "label": "Investigate: probably air pocket / under-fill, re-fill & re-dose",
                  "x": 0.15,
                  "y": 0.2
                },
                {
                  "label": "Drain, refill, re-test: too strong, flush down (>10)",
                  "x": 0.85,
                  "y": 0.82
                },
                {
                  "label": "Suspicious high: check sample was truly from dosed water",
                  "x": 0.85,
                  "y": 0.22
                },
                {
                  "label": "Target zone after final flush: commission 0.2–1.0",
                  "x": 0.52,
                  "y": 0.6
                }
              ]
            }
          },
          {
            "type": "points",
            "title": "The GWCL residual decision rule, stated plainly",
            "items": [
              "Residual after 24 h is comfortably present but not extreme → the dose did its work; proceed to final bacteriological, pH and turbidity sampling.",
              "Residual exceeds 10 mg/L → too strong to leave or release; DRAIN and REFILL the pipeline, then re-test (this is an explicit GWCL step).",
              "Final residual lands between 0.2 and 1.0 mg/L with passing bacteriology → PUT THE LINE INTO SERVICE.",
              "Final residual is above 1.0 mg/L → FLUSH AGAIN with fresh drinking water, refill, and repeat the residual test until it falls into 0.2–1.0.",
              "Final residual is below 0.2 mg/L → no protective residual; the water cannot be commissioned safely — re-dose or extend contact and re-test.",
              "Bacteriology fails (coliforms present) even with a good residual → the disinfection did not penetrate everywhere (dead-leg, air pocket); re-disinfect the whole section, never just re-flush."
            ]
          },
          {
            "type": "h",
            "text": "The C651 numbers every crew should know"
          },
          {
            "type": "p",
            "text": "ANSI/AWWA C651 turns 'disinfect the main' into exact doses, hold times and clearance tests. These are the figures international crews are held to — and the upgrade path for the GWCL routine."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Four disinfection methods (AWWA C651)",
              "caption": "Pick by situation: new long mains favour continuous-feed or slug; repairs lean on spray/swab.",
              "columns": [
                {
                  "head": "Continuous-feed",
                  "items": [
                    "Dose ≥ 25 mg/L free chlorine",
                    "Hold 24 hours",
                    "≥ 10 mg/L residual at the end",
                    "The default for new mains"
                  ]
                },
                {
                  "head": "Slug (long/large mains)",
                  "items": [
                    "100 mg/L slug moved slowly",
                    "≥ 3 h contact on every surface",
                    "Stays > 50 mg/L at sample points",
                    "Less water than filling the whole main"
                  ]
                },
                {
                  "head": "Tablet / granule",
                  "items": [
                    "25–50 mg/L target",
                    "Hold 24 h (48 h if < 5 °C)",
                    "No pre-flush — debris must be minimal",
                    "For short extensions"
                  ]
                },
                {
                  "head": "Spray / swab (repairs)",
                  "items": [
                    "1% solution (10,000 mg/L)",
                    "On tools, fittings, cut ends",
                    "Rinse/flush within ~30 min",
                    "Mandatory habit on every repair"
                  ]
                }
              ]
            }
          },
          {
            "type": "points",
            "title": "Bacteriological clearance — beyond a single sample",
            "items": [
              "Two CONSECUTIVE sample sets, 16–24 h apart, both coliform-absent — one pass is not clearance.",
              "Sample every ~365 m (1,200 ft) plus line ends and every branch; tighten to every ~60 m (200 ft) if trench water entered the main.",
              "Heterotrophic plate count < 500 CFU/mL — a main can pass coliforms while still carrying high background growth.",
              "Adopt risk-based repair categories: Category 1 (controlled, under pressure) can skip lab clearance; Category 3 (uncontrolled break, trench water in) demands full testing and may justify a boil-water advisory.",
              "Dechlorinate discharge water (sodium thiosulfate / ascorbic acid) before it reaches drains or streams."
            ]
          },
          {
            "type": "callout",
            "label": "Add to the GWCL routine",
            "text": "Three cheap upgrades with outsized payoff: carry a 1% chlorine spray bottle on every repair truck and swab every fitting before it goes in; flush at a true scouring velocity (≥ 0.91 m/s) before and after disinfection; and move from one clearance sample to two consecutive sets."
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario — disinfecting a repaired 300 mm main at Weija",
            "text": "A burst on a 300 mm (0.3 m) ductile-iron main is repaired over a 120 m isolated section. STEP 1 — Volume: V = (π/4) × D² × L = 0.7854 × 0.3² × 120 = 0.7854 × 0.09 × 120 = 8.48 m³ = 8 480 litres. STEP 2 — Available chlorine needed at 50 mg/L: mass = dose × volume = 50 mg/L × 8 480 L = 424 000 mg = 424 g of pure available chlorine. STEP 3 — Correct for product strength: using HTH calcium hypochlorite at 65% available chlorine, weigh out 424 ÷ 0.65 ≈ 652 g (about 0.65 kg). STEP 4 — Dissolve the 652 g fully in a drum of water (never tip dry powder into the main). STEP 5 — Fill the section to half bore (~4 240 L), CLOSE THE INLET VALVE to stop backflow, dose the dissolved solution, then REFILL to full bore to drive out air pockets. STEP 6 — Draw an initial residual sample. STEP 7 — Hold 24 hours. RESULT: at 24 h the residual reads 6 mg/L (within range, line was reasonably clean). STEP 8 — Flush, then take the final sample: bacteriology clear, turbidity low, pH normal, free chlorine 0.7 mg/L. Verdict: 0.7 is inside 0.2–1.0 → commission the main. Had it read 1.6 mg/L, GWCL practice is to flush again with fresh supply and re-test until ≤1.0."
          },
          {
            "type": "svg",
            "title": "The chlorine race: dose decays toward the 10 mg/L acceptance gate",
            "caption": "Chlorine demand (biofilm, debris, trench soil) eats the dose over the 24-hour hold. A clean main coasts in above the C651 gate of 10 mg/L — a dirty one crosses it early and must be re-cleaned and re-dosed, not just topped up.",
            "viewBox": "0 0 760 370",
            "body": "<defs><marker id=\"dz3cr-ah\" markerWidth=\"9\" markerHeight=\"9\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#1B3A5C\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"358\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">THE 24-HOUR CHLORINE RACE (AWWA C651, continuous-feed)</text><line x1=\"90\" y1=\"300\" x2=\"700\" y2=\"300\" stroke=\"#1B3A5C\" stroke-width=\"2\" marker-end=\"url(#dz3cr-ah)\"/><line x1=\"90\" y1=\"300\" x2=\"90\" y2=\"54\" stroke=\"#1B3A5C\" stroke-width=\"2\" marker-end=\"url(#dz3cr-ah)\"/><text x=\"40\" y=\"70\" font-size=\"11\" fill=\"#1B3A5C\">mg/L free Cl</text><text x=\"62\" y=\"92\" font-size=\"11\" fill=\"#1B3A5C\">50</text><line x1=\"84\" y1=\"88\" x2=\"96\" y2=\"88\" stroke=\"#1B3A5C\"/><text x=\"62\" y=\"176\" font-size=\"11\" fill=\"#1B3A5C\">25</text><line x1=\"84\" y1=\"172\" x2=\"96\" y2=\"172\" stroke=\"#1B3A5C\"/><text x=\"62\" y=\"246\" font-size=\"11\" fill=\"#1B3A5C\">10</text><line x1=\"84\" y1=\"242\" x2=\"96\" y2=\"242\" stroke=\"#1B3A5C\"/><text x=\"86\" y=\"316\" font-size=\"11\" fill=\"#1B3A5C\">0 h</text><text x=\"386\" y=\"316\" font-size=\"11\" fill=\"#1B3A5C\">12 h</text><text x=\"676\" y=\"316\" font-size=\"11\" fill=\"#1B3A5C\">24 h</text><line x1=\"90\" y1=\"242\" x2=\"700\" y2=\"242\" stroke=\"#C0392B\" stroke-width=\"2\" stroke-dasharray=\"7 5\"/><text x=\"520\" y=\"236\" font-size=\"12\" font-weight=\"700\" fill=\"#C0392B\">ACCEPTANCE GATE: ≥ 10 mg/L at 24 h</text><path d=\"M90 88 C 240 110, 420 150, 695 212\" fill=\"none\" stroke=\"#2C7A4B\" stroke-width=\"3.5\"/><text x=\"300\" y=\"120\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">clean main: coasts in ABOVE the gate ✓</text><text x=\"300\" y=\"136\" font-size=\"11\" fill=\"#2C7A4B\">→ dechlorinate, flush, take 2 sample sets</text><path d=\"M90 88 C 200 170, 300 250, 430 292\" fill=\"none\" stroke=\"#C0392B\" stroke-width=\"3\"/><circle cx=\"318\" cy=\"242\" r=\"6\" fill=\"#C0392B\"/><text x=\"120\" y=\"268\" font-size=\"12\" font-weight=\"700\" fill=\"#C0392B\">dirty main: crosses early ✗</text><text x=\"120\" y=\"284\" font-size=\"11\" fill=\"#C0392B\">→ re-flush, re-clean, re-dose (not a top-up)</text><g><rect x=\"430\" y=\"92\" width=\"260\" height=\"84\" rx=\"9\" fill=\"#FFFFFF\" stroke=\"#E0E6ED\"/><text x=\"444\" y=\"112\" font-size=\"12\" font-weight=\"700\" fill=\"#0E6E6B\">The demand “thieves” eating your dose</text><text x=\"444\" y=\"130\" font-size=\"11.5\" fill=\"#1B3A5C\">· biofilm and organic debris on the wall</text><text x=\"444\" y=\"146\" font-size=\"11.5\" fill=\"#1B3A5C\">· soil and trench water that entered the cut</text><text x=\"444\" y=\"162\" font-size=\"11.5\" fill=\"#1B3A5C\">· corrosion products and sediment</text></g><rect x=\"90\" y=\"328\" width=\"600\" height=\"30\" rx=\"8\" fill=\"#F3FBF5\" stroke=\"#CBE7D2\"/><text x=\"104\" y=\"347\" font-size=\"11.5\" fill=\"#2C7A4B\" font-weight=\"600\">Start at ≥ 25 mg/L (50 if dirty) · hold 24 h · finish ≥ 10 mg/L · then two coliform-free sample sets 16–24 h apart</text>"
          },
          {
            "type": "svg",
            "title": "Why GWCL half-fills, closes the inlet, then tops up to full bore",
            "caption": "Dosing into a half-full pipe lets the concentrated solution mix as the rising water fills the bore; closing the inlet valve first blocks backflow of strong chlorine into the live network; topping to full bore drives the dosed water into every high point so no air pocket escapes disinfection.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"disinfection-3-15-disinfection-fill\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"30\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Half-fill → close inlet → dose → full bore</text><g><rect x=\"60\" y=\"70\" width=\"300\" height=\"60\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><rect x=\"60\" y=\"100\" width=\"300\" height=\"30\" rx=\"0\" fill=\"url(#disinfection-3-15-disinfection-fill)\" opacity=\"0.85\"/><text x=\"70\" y=\"60\" font-size=\"12\" fill=\"#1B3A5C\" font-weight=\"700\">1. Half bore + close inlet</text><rect x=\"50\" y=\"82\" width=\"12\" height=\"36\" fill=\"#C0392B\"/><text x=\"30\" y=\"140\" font-size=\"11\" fill=\"#C0392B\">inlet valve CLOSED — no backflow</text><circle cx=\"210\" cy=\"60\" r=\"4\" fill=\"#0E6E6B\"/><text x=\"222\" y=\"64\" font-size=\"11\" fill=\"#0E6E6B\">dissolved chlorine dosed in</text></g><g><rect x=\"60\" y=\"210\" width=\"300\" height=\"60\" rx=\"8\" fill=\"url(#disinfection-3-15-disinfection-fill)\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><text x=\"70\" y=\"200\" font-size=\"12\" fill=\"#1B3A5C\" font-weight=\"700\">2. Top up to FULL bore</text><text x=\"70\" y=\"245\" font-size=\"12\" fill=\"#FFFFFF\" font-weight=\"700\">no air pocket left</text></g><g><path d=\"M430 90 q 80 -50 160 0\" fill=\"none\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><rect x=\"430\" y=\"90\" width=\"160\" height=\"40\" fill=\"none\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><ellipse cx=\"510\" cy=\"82\" rx=\"34\" ry=\"14\" fill=\"#E0E6ED\" stroke=\"#9AA3AE\"/><text x=\"480\" y=\"86\" font-size=\"11\" fill=\"#9AA3AE\">AIR</text><rect x=\"430\" y=\"100\" width=\"160\" height=\"30\" fill=\"url(#disinfection-3-15-disinfection-fill)\" opacity=\"0.7\"/><text x=\"430\" y=\"158\" font-size=\"12\" fill=\"#C0392B\" font-weight=\"700\">Air pocket at high point =</text><text x=\"430\" y=\"176\" font-size=\"12\" fill=\"#C0392B\">undisinfected zone → coliform risk</text></g><g><rect x=\"430\" y=\"230\" width=\"160\" height=\"40\" fill=\"url(#disinfection-3-15-disinfection-fill)\" stroke=\"#2C7A4B\" stroke-width=\"2.5\"/><text x=\"430\" y=\"300\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">Full bore = chlorine reaches</text><text x=\"430\" y=\"318\" font-size=\"12\" fill=\"#2C7A4B\">every crown and crevice</text></g>"
          },
          {
            "type": "exercise",
            "prompt": "GWCL crews must disinfect a newly laid 200 mm (0.2 m) main, 250 m long, to a 50 mg/L dose using sodium hypochlorite of 12% available chlorine. (a) Compute the pipe volume in litres. (b) Compute the mass of pure available chlorine required. (c) Compute the litres of the 12% hypochlorite solution to add (assume the solution weighs ~1.2 kg/L). (d) The 24-hour residual reads 0.1 mg/L — what does the SOP require you to do, and why?",
            "answer": "(a) V = (π/4) × D² × L = 0.7854 × 0.2² × 250 = 0.7854 × 0.04 × 250 = 7.854 m³ = 7 854 L. (b) Pure available chlorine = 50 mg/L × 7 854 L = 392 700 mg ≈ 393 g. (c) At 12% strength, mass of product = 393 ÷ 0.12 ≈ 3 273 g of available chlorine content; as a 12% w/w solution that is 393 ÷ 0.12 = 3.27 kg of product, and at 1.2 kg/L that is ≈ 2.7 litres of hypochlorite solution. (d) A residual of 0.1 mg/L is BELOW the 0.2 mg/L floor — the line had heavy chlorine demand (dirty/biofilm) that consumed almost all the dose, so there is no protective residual and you cannot prove the microbes were killed. You must re-disinfect the section (re-dose to 50 mg/L and re-hold 24 h), not merely flush, because a collapsed residual means the kill was never assured."
          }
        ],
        "sources": [
          {
            "title": "ANSI/AWWA C651-14, Disinfecting Water Mains, American Water Works Association"
          },
          {
            "title": "ANSI/AWWA C651-23, Disinfecting Water Mains, American Water Works Association"
          },
          {
            "title": "WHO, Guidelines for Drinking-water Quality, 4th edition incorporating the 1st addendum, World Health Organization (free chlorine ≥0.5 mg/L after 30 min at pH <8; ≥0.2 mg/L at point of delivery)"
          },
          {
            "title": "AWWA Manual M41, Ductile-Iron Pipe and Fittings, American Water Works Association"
          },
          {
            "title": "GWCL Standard Operating Procedures for Water Distribution, Disinfection (pp. 27–28)"
          },
          {
            "title": "ANSI/AWWA C651 — Disinfecting Water Mains",
            "author": "AWWA",
            "note": "doses, contact times, sampling and repair categories"
          },
          {
            "title": "NotebookLM Deep Research synthesis — 29 imported sources",
            "note": "full Q&A in assets/gwcl-sop/research-notes.md"
          }
        ]
      },
      {
        "tier": 4,
        "title": "Connections & Mastery",
        "minutes": 10,
        "buildsOn": "Deep Dive",
        "recap": "You can now derive every GWCL disinfection number: volume from pipe geometry, mass from dose corrected for product strength, the 24-hour CT hold to beat chlorine demand, and the 0.2–1.0 mg/L commissioning window set by both health and taste.",
        "teaser": "Disinfection never happens alone. It is the last gate after laying, pressure testing and flushing, and it hands off to metering and service connections. See how the whole SOP family interlocks, then carry away a pocket cheat-sheet you can use at the trench edge.",
        "blocks": [
          {
            "type": "lead",
            "text": "Disinfection is the chemical signature at the bottom of a contract that several earlier crews already signed — and if any of them signed badly, your chlorine result is where the forgery shows up."
          },
          {
            "type": "h",
            "text": "How disinfection threads through the other GWCL SOP sections"
          },
          {
            "type": "points",
            "title": "The handoffs, upstream and downstream",
            "items": [
              "PIPE LAYING → Disinfection: clean laying determines your chlorine demand. Open pipe ends left uncapped overnight let in soil, rodents and water; that debris becomes the 'thieves' that collapse your residual. A well-laid, capped, dry main disinfects on the first attempt.",
              "PRESSURE TESTING → Disinfection: the SOP is explicit — depressurize ONLY after the pressure test is confirmed complete and passing. Testing happens in sections ≤500 m, never exceeding 8 hours at 1.5× the system pressure rating; disinfection then works that same isolated section. Test first, disinfect second — never the reverse.",
              "FLUSHING → Disinfection (both sides): BEFORE dosing, the SOP fills to full bore and flushes at 0.8 m/s for 15 minutes to purge dirt and debris — this lowers chlorine demand so the dose survives. AFTER the hold, flushing is how you bring an over-strength residual (>1.0 mg/L) down into the commissioning band.",
              "BURSTS / REPAIRS → Disinfection: every post-burst repair re-opens a main to contamination, so the same disinfect-and-sample gate applies to repairs, not just new mains. A repaired cast-iron section carries rust — expect high demand and dose accordingly.",
              "VALVES & HYDRANTS → Disinfection: you cannot create an isolated dosing section without closing the right valves first ('close all valves prior to laying or repair'), and hydrants are the flushing and sampling points. A passing valve that leaks live water into your section dilutes the dose and ruins the test.",
              "NEW SERVICE CONNECTIONS → Disinfection: a main is only commissioned into service once it passes 0.2–1.0 mg/L with clean bacteriology; only then may service connections draw from it. Connecting customers to an un-cleared main is the cardinal sin this whole SOP prevents.",
              "METERING → Disinfection: commissioning establishes the baseline of clean, residual-carrying water that meters then account for; a main that keeps failing bacteriology cannot be metered into the billed network."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "Where disinfection sits in the commissioning chain",
              "caption": "Each gate must pass before the next begins. Disinfection is the final water-quality gate before a main carries customers.",
              "steps": [
                {
                  "label": "Lay / repair main",
                  "sub": "close valves first; cap ends; minimise debris"
                },
                {
                  "label": "Fill full bore + pre-flush",
                  "sub": "0.8 m/s for 15 min; expel air; lower demand"
                },
                {
                  "label": "Pressure test",
                  "sub": "≤500 m sections; ≤8 h at 1.5× rating"
                },
                {
                  "label": "Disinfect",
                  "sub": "50 mg/L slug; close inlet; 24 h contact"
                },
                {
                  "label": "Sample & flush",
                  "sub": "residual, pH, turbidity, bacteriology"
                },
                {
                  "label": "Commission",
                  "sub": "free Cl 0.2–1.0 mg/L → into service"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Pocket cheat-sheet — GWCL disinfection at the trench edge"
          },
          {
            "type": "steps",
            "title": "Do this, in order",
            "items": [
              "CONFIRM the pressure test passed, then depressurize.",
              "VOLUME: V (L) = 785.4 × D² × L, with D in metres, L in metres (e.g. 0.3 m × 100 m = 7 069 L). Memorise per-metre: 100 mm≈7.9 L, 150 mm≈17.7 L, 200 mm≈31.4 L, 300 mm≈70.7 L, 400 mm≈125.7 L.",
              "DOSE = 50 mg/L. Pure chlorine needed (g) = 50 × V(L) ÷ 1000.",
              "CORRECT for strength: product (g) = pure chlorine (g) ÷ available-chlorine fraction (HTH ~0.65, NaOCl ~0.12).",
              "DISSOLVE fully in a drum — never tip dry powder into the main.",
              "HALF-FILL, then CLOSE the inlet valve (stop backflow), DOSE, then top up to FULL BORE (kill air pockets).",
              "Take INITIAL residual sample. HOLD 24 hours.",
              "Re-test: if >10 mg/L → drain & refill. Then sample for bacteriology, pH, turbidity, residual.",
              "COMMISSION only at free Cl 0.2–1.0 mg/L with clean bacteriology. If >1.0 → flush with fresh water, refill, re-test. If <0.2 or coliforms present → re-disinfect."
            ]
          },
          {
            "type": "callout",
            "label": "Field reminder",
            "text": "GWCL doses to 50 mg/L and commissions at 0.2–1.0 mg/L. AWWA C651 commonly cites ≥25 mg/L held ~24 h and a final residual no higher than the surrounding distribution system; WHO sets ≥0.5 mg/L free chlorine after 30 min contact and ≥0.2 mg/L at the point of delivery. The numbers differ by standard — always apply the GWCL values on a GWCL job, and know the others so you can explain the logic to an auditor."
          },
          {
            "type": "exercise",
            "prompt": "A crew commissions a 150 mm main reading 1.8 mg/L free chlorine, clean bacteriology, normal pH and turbidity. A junior engineer says 'WHO allows up to 5 mg/L safely, so connect the customers.' Why is the engineer wrong under GWCL practice, and what is the correct action?",
            "answer": "Bacteriological safety is not the only gate. GWCL's commissioning window is 0.2–1.0 mg/L; 1.8 mg/L is above the ceiling. The ceiling is set by consumer acceptability — at 1.8 mg/L the water smells and tastes strongly of chlorine and customers will reject it (and may store it in unsafe ways). The correct action per the SOP: FLUSH the main again with a fresh supply of drinking water, refill, and repeat the residual test until it falls within 0.2–1.0 mg/L; only then put the line into service. WHO's 5 mg/L health limit is irrelevant to GWCL's operational commissioning rule."
          },
          {
            "type": "exercise",
            "prompt": "Two new mains are dosed identically to 50 mg/L for 24 h. Main A returns a residual of 11 mg/L; Main B returns 0.05 mg/L. Diagnose each line, state the SOP action for each, and explain what the two results reveal about the upstream laying and flushing work.",
            "answer": "Main A (11 mg/L): the dose was barely consumed → the pipe was very clean with low chlorine demand (good laying, capped ends, effective pre-flush). But 11 mg/L exceeds the GWCL 10 mg/L threshold, so the SOP action is to DRAIN and REFILL the pipeline before final sampling. Main B (0.05 mg/L): the dose was almost entirely consumed → very high chlorine demand from debris, biofilm or rust, signalling poor laying/capping or inadequate pre-flush; with no surviving residual the kill is unproven. SOP action: RE-DISINFECT the section (re-dose 50 mg/L, re-hold 24 h), and investigate the line for trapped debris or an air pocket. The contrast shows disinfection is a report card on the laying and flushing crews, not just a chemistry step."
          },
          {
            "type": "callout",
            "label": "Mastery check",
            "text": "If you can stand at a GWCL trench and, from pipe diameter and length alone, name the litres of water, the grams of hypochlorite, the contact time, the drain-and-refill trigger, and the exact commissioning band — and then explain to an auditor why each number exists by pointing to chlorine demand, the CT principle and consumer taste — you have mastered disinfection. The final test of mastery is this: you never connect a customer to a main you cannot prove, in writing, landed between 0.2 and 1.0 mg/L with clean bacteriology."
          }
        ],
        "sources": []
      }
    ]
  },
  {
    "id": "flushing",
    "name": "Flushing of Pipelines",
    "summary": "Clearing sediment, air and contamination so delivered water stays clean.",
    "cards": [
      {
        "q": "What is the single main purpose of flushing a water main?",
        "a": "To provide safe, quality water to the customer by removing accumulated debris, suspended particles, objectionable odour, and potential contaminants from the distribution system."
      },
      {
        "q": "Name four benefits flushing delivers in the distribution network.",
        "a": "(1) Removes accumulated debris from the system; (2) eliminates suspended particles in the water; (3) clears water of objectionable odour; (4) removes potential contaminants after a pipe burst or repair."
      },
      {
        "q": "List the factors that can compromise water quality and create the need to flush.",
        "a": "Non-potable water intrusion via pressure loss, sediment build-up in pipes, pipe-wall biofilms, vandalism, and exposure of pipelines to bacteria or filth during repairs."
      },
      {
        "q": "What six things does an effective flushing program require before you start?",
        "a": "A flushing plan from the Water Quality department, a distribution map, a flushing form, the locations of valves/hydrants/washouts, and a valve key or pipe wrench."
      },
      {
        "q": "Why must a washout valve or hydrant be opened SLOWLY?",
        "a": "To prevent water hammer — a sudden pressure surge from rapidly changing the flow velocity that can crack pipes, blow joints, or damage fittings."
      },
      {
        "q": "Once a hydrant or washout is opened, how far should it be opened?",
        "a": "Fully. Open slowly to avoid water hammer, but then open fully so you reach the high velocity needed to scour the pipe walls."
      },
      {
        "q": "What two end-point conditions tell you flushing is complete?",
        "a": "(a) Water runs clear with no visible sediment, and (b) there is no objectionable odour."
      },
      {
        "q": "How long do you flush for ROUTINE flushing?",
        "a": "10 minutes."
      },
      {
        "q": "How long do you flush after a repair, or following a water-quality sampling report?",
        "a": "After repairs, flush until water is clear with no sediment and no odour. For a sampling report, flush per the Water Quality department's recommendations, then submit for resampling and analysis."
      },
      {
        "q": "Where should flushed water be directed, and what sign must be displayed?",
        "a": "Direct flushed water into storm drains, and place signage reading 'Pipeline flushing by GWCL' at every flushing location."
      },
      {
        "q": "What must you confirm about the network BEFORE flushing, and what do you record?",
        "a": "Confirm there is adequate pressure and velocity in the network. Record on the flushing form the time flushing commenced and the time the valve was closed."
      },
      {
        "q": "How should the hydrant or washout valve be closed at the end, and why?",
        "a": "Slowly — closing fast collapses the flow velocity instantly and triggers water hammer. Record the closing time on the flushing form."
      }
    ],
    "digests": [
      {
        "tier": 1,
        "title": "The Gist",
        "minutes": 2,
        "buildsOn": "",
        "recap": "",
        "teaser": "Every pipe slowly silts up like a kettle. Flushing is the deliberate fast rinse that keeps your water clean before it reaches the tap.",
        "blocks": [
          {
            "type": "lead",
            "text": "Flushing is the controlled high-velocity rinse of a water main — you open a hydrant or washout and let water race through fast enough to sweep out the sediment, biofilm and contamination that quietly settle inside every pipe."
          },
          {
            "type": "points",
            "title": "What to hold onto",
            "items": [
              "The goal is one thing: safe, quality water at the customer's tap. Everything else is a means to that end.",
              "You flush to remove four troubles — accumulated debris, suspended particles, objectionable odour, and contaminants that enter during a burst or repair.",
              "Speed is the secret. Water moving slowly carries nothing; water moving fast scrubs the pipe wall. Flushing is really about creating velocity, not just letting water run.",
              "Open slowly, run fully, close slowly. Sudden changes cause water hammer — a pressure shock that can crack the very main you are trying to clean.",
              "Know when to stop: water clear with no visible sediment and no objectionable odour. Routine jobs get 10 minutes; repairs and quality-report flushes run until clean.",
              "It is a planned operation, not a guess — you need a flushing plan, a distribution map, the flushing form, and the valve/hydrant locations before you touch anything."
            ]
          }
        ],
        "sources": []
      },
      {
        "tier": 2,
        "title": "Core Mechanics",
        "minutes": 9,
        "buildsOn": "The Gist",
        "recap": "You know flushing is a deliberate high-velocity rinse aimed at delivering safe water, that velocity does the cleaning, and that you open slowly, run fully, and stop when the water is clear and odour-free.",
        "teaser": "Why does a slow trickle leave a pipe dirty while a fast rush scrubs it spotless? The answer is shear at the wall — and it dictates every move you make on the valve.",
        "blocks": [
          {
            "type": "lead",
            "text": "Flushing works because fast-moving water drags hard against the pipe wall; that drag — shear stress — is what peels off biofilm and lifts settled grit, so the whole job is a battle to reach and hold a high enough velocity long enough to carry the dirt out a hydrant."
          },
          {
            "type": "h",
            "text": "The physics in one idea: shear at the wall"
          },
          {
            "type": "p",
            "text": "Picture sediment resting on the floor (invert) of a pipe. A gentle flow glides over the top and the grit never moves. Speed the water up and the layer right against the pipe wall tears at the deposits — like the difference between a calm stream that leaves silt on the riverbed and a flood that scours it clean. That tearing force is shear stress, and it climbs steeply with velocity. This is why opening a hydrant 'a little' achieves almost nothing: below a threshold velocity the water simply reroutes the dirt to the next low spot instead of removing it."
          },
          {
            "type": "p",
            "text": "Industry practice puts the useful scouring range at roughly 1.0 to 1.5 m/s and above. Ordinary distribution flow sits well under that, which is exactly why a deliberate flush is needed — you must artificially crank the velocity high by sending the whole flow out one open hydrant. The faster the slug of water, the more sediment, biofilm and corrosion product it strips and carries away rather than just stirs up."
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "Flushing does not clean the pipe with water — it cleans the pipe with velocity. Water is only the vehicle. If you cannot reach scouring velocity, you are wasting water and moving the problem downstream, not solving it."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "The GWCL flushing sequence",
              "caption": "Each step maps to the SOP: plan and notify, isolate, open slowly, run fully until clean, close slowly, document.",
              "steps": [
                {
                  "label": "Prepare",
                  "sub": "Plan, map, form, valve key; identify the area from the program"
                },
                {
                  "label": "Notify",
                  "sub": "Warn affected customers before flushing"
                },
                {
                  "label": "Isolate",
                  "sub": "Close valves to define the area being flushed"
                },
                {
                  "label": "Open slowly",
                  "sub": "Crack the hydrant/washout to avoid water hammer, then open fully"
                },
                {
                  "label": "Run & watch",
                  "sub": "Flush to storm drain until clear + no odour (10 min routine)"
                },
                {
                  "label": "Close slowly",
                  "sub": "Ease the valve shut; record start and close times"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Walking through it, step by step"
          },
          {
            "type": "steps",
            "title": "How a flush actually runs",
            "items": [
              "Confirm the program: identify the area to be flushed from the Water Quality department's flushing plan and the distribution map.",
              "Notify customers who will be affected before you start — they will see discoloured water and pressure changes.",
              "Check the network has adequate pressure and velocity; without supply pressure behind it, an open hydrant cannot reach scouring velocity.",
              "Isolate the area by operating valves so flow is forced through the section you want cleaned, out toward the open hydrant.",
              "Open the washout valve or hydrant SLOWLY to prevent water hammer — then open it FULLY to maximise velocity.",
              "Direct the flushed water into a storm drain and record the time flushing commenced on the flushing form.",
              "Flush until the water is clear with no visible sediment and no objectionable odour; for routine flushing this is about 10 minutes, longer after repairs.",
              "Close the hydrant or washout SLOWLY, record the closing time, and place 'Pipeline flushing by GWCL' signage at the location."
            ]
          },
          {
            "type": "svg",
            "title": "Why velocity cleans the pipe",
            "caption": "Slow flow glides over settled sediment and biofilm; a fast flush raises wall shear and carries the deposits out the open hydrant.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"flushing-2-8-flushing-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><marker id=\"flushing-2-8-flushing-arr\" markerWidth=\"10\" markerHeight=\"10\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#1B3A5C\"/></marker><marker id=\"flushing-2-8-flushing-arrR\" markerWidth=\"10\" markerHeight=\"10\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#C0392B\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Velocity is the cleaning tool, not the water</text><text x=\"24\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#9AA3AE\">TOP: slow distribution flow — sediment stays put</text><rect x=\"40\" y=\"82\" width=\"600\" height=\"58\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#9AA3AE\"/><rect x=\"40\" y=\"118\" width=\"600\" height=\"22\" fill=\"url(#flushing-2-8-flushing-water)\" opacity=\"0.25\"/><ellipse cx=\"130\" cy=\"131\" rx=\"22\" ry=\"6\" fill=\"#9C7A4B\"/><ellipse cx=\"250\" cy=\"133\" rx=\"30\" ry=\"6\" fill=\"#9C7A4B\"/><ellipse cx=\"410\" cy=\"131\" rx=\"26\" ry=\"6\" fill=\"#9C7A4B\"/><ellipse cx=\"540\" cy=\"133\" rx=\"28\" ry=\"6\" fill=\"#9C7A4B\"/><path d=\"M70,100 L150,100\" stroke=\"#2980B9\" stroke-width=\"2\" marker-end=\"url(#flushing-2-8-flushing-arr)\"/><text x=\"180\" y=\"104\" font-size=\"12\" fill=\"#2980B9\">low velocity (~0.3 m/s)</text><text x=\"500\" y=\"104\" font-size=\"12\" fill=\"#9C7A4B\" font-weight=\"700\">deposits + biofilm remain</text><text x=\"24\" y=\"190\" font-size=\"13\" font-weight=\"700\" fill=\"#9AA3AE\">BOTTOM: full flush — high velocity scours the wall</text><rect x=\"40\" y=\"202\" width=\"560\" height=\"58\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1B3A5C\"/><rect x=\"40\" y=\"202\" width=\"560\" height=\"58\" rx=\"6\" fill=\"url(#flushing-2-8-flushing-water)\" opacity=\"0.85\"/><path d=\"M70,231 L560,231\" stroke=\"#FFFFFF\" stroke-width=\"3\" marker-end=\"url(#flushing-2-8-flushing-arr)\"/><path d=\"M70,216 L520,216\" stroke=\"#C0392B\" stroke-width=\"2\" marker-end=\"url(#flushing-2-8-flushing-arrR)\"/><text x=\"120\" y=\"212\" font-size=\"12\" fill=\"#C0392B\" font-weight=\"700\">wall shear tears off deposits</text><rect x=\"600\" y=\"180\" width=\"30\" height=\"100\" rx=\"4\" fill=\"#1B3A5C\"/><rect x=\"588\" y=\"176\" width=\"54\" height=\"12\" rx=\"3\" fill=\"#1B3A5C\"/><path d=\"M615,280 q4,18 0,34\" stroke=\"url(#flushing-2-8-flushing-water)\" stroke-width=\"10\" fill=\"none\"/><circle cx=\"612\" cy=\"322\" r=\"3\" fill=\"#9C7A4B\"/><circle cx=\"620\" cy=\"318\" r=\"3\" fill=\"#9C7A4B\"/><text x=\"560\" y=\"305\" font-size=\"12\" fill=\"#1B3A5C\" font-weight=\"700\">open hydrant</text><text x=\"540\" y=\"330\" font-size=\"11\" fill=\"#9AA3AE\">dirty water to storm drain</text><text x=\"655\" y=\"110\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">Open</text><text x=\"655\" y=\"126\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">slowly,</text><text x=\"655\" y=\"230\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">run</text><text x=\"655\" y=\"246\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">fully</text>"
          },
          {
            "type": "callout",
            "label": "Watch out",
            "text": "Water hammer is the hidden hazard. The same energy that scours the pipe becomes a battering ram if you slam a valve. Always open and close slowly — the SOP repeats this for both the open and the close because a fast close is just as dangerous as a fast open."
          },
          {
            "type": "points",
            "title": "The non-negotiables from the SOP",
            "items": [
              "Confirm adequate pressure and velocity before you open anything.",
              "Open slowly to prevent water hammer; then open fully for scouring velocity.",
              "Send flushed water to a storm drain — never let it pool or flood property.",
              "Record the start time and the close time on the flushing form.",
              "Stop only when water is clear with no sediment and no objectionable odour.",
              "Close slowly and post 'Pipeline flushing by GWCL' signage; comply with GWCL Health and Safety Standards."
            ]
          }
        ],
        "sources": []
      },
      {
        "tier": 3,
        "title": "Deep Dive",
        "minutes": 20,
        "buildsOn": "Core Mechanics",
        "recap": "You know flushing pushes a high-velocity slug of water through a main to drag out sediment, biofilm and odour, that GWCL opens washouts and hydrants slowly to avoid water hammer, and that routine flushing runs ~10 minutes or until water runs clear and odour-free.",
        "teaser": "But why does velocity matter more than time? Why does the same hydrant clean a 4-inch lateral beautifully yet barely stir a 12-inch main? This dive gets to the physics of shear, the engineering of unidirectional flushing, and how to size a flush before you ever touch a valve key.",
        "blocks": [
          {
            "type": "lead",
            "text": "Flushing is not about how much water you spill — it is about how hard that water scrapes the inside wall of the pipe, and that scraping force is governed almost entirely by velocity."
          },
          {
            "type": "h",
            "text": "First principles: cleaning is a shear-stress problem, not a volume problem"
          },
          {
            "type": "p",
            "text": "Sediment, rust tubercles and biofilm cling to the pipe wall. To lift them you must apply a tangential dragging force along that wall — what engineers call boundary shear stress. The water moving past the wall exerts this drag, and it rises with the SQUARE of velocity. Double the velocity and you roughly quadruple the scouring force. This is why a trickle, no matter how long it runs, never cleans a main: low velocity means low shear, and the deposits simply sit there bathed in slow water."
          },
          {
            "type": "p",
            "text": "Velocity in a full pipe is set by flow rate divided by cross-sectional area: V = Q / A. The area of a pipe grows with the SQUARE of its diameter, so a 12-inch main has nine times the area of a 4-inch lateral. To hit the same scouring velocity in the big main you must push roughly nine times the flow through it. A single hydrant that screams clean in a 4-inch lateral can only dribble in a 12-inch main — same hydrant, same opening, but the velocity collapses because the water spreads across a far larger area. This single fact drives every decision in a serious flushing program."
          },
          {
            "type": "callout",
            "label": "The threshold to remember",
            "text": "Industry practice (AWWA C651) sets a minimum scouring velocity of about 2.5 ft/s (0.76 m/s) to lift accumulated sediment; 3 to 5 ft/s is the effective working band, and unidirectional flushing pushes 5 to 10 ft/s to strip tuberculation and tough biofilm. Below ~2.5 ft/s you are wetting the pipe, not cleaning it."
          },
          {
            "type": "callout",
            "label": "Analogy: the broom vs. the mist",
            "text": "Picture cleaning a long, dusty corridor. Misting it with a spray bottle for an hour just makes muddy paste that stays put — that is low-velocity 'courtesy' flushing. Now picture one firm sweep with a stiff broom: the bristles drag along the floor and carry the dust out the door in one pass. Velocity is the stiffness of your broom. A fast slug of water IS the broom; the pipe wall is the floor; the open washout is the open door. You don't sweep harder by sweeping longer — you sweep harder by pressing the bristles down, i.e. by raising velocity. And just as a broom only works if you sweep toward ONE exit, flushing only works if the dirty water has one clear direction to travel — which is the whole idea behind unidirectional flushing."
          },
          {
            "type": "h",
            "text": "Conventional vs. unidirectional flushing"
          },
          {
            "type": "p",
            "text": "In conventional flushing you simply open a hydrant or washout and let it run. Water arrives from every direction in the looped network, so the flow splits among many paths and the velocity in any one pipe stays modest (typically 1 to 3 ft/s). It uses a lot of water for a middling clean. Unidirectional flushing (UDF) is the engineered upgrade GWCL should aspire to: you deliberately CLOSE selected valves so water is forced down a single isolated path to one open outlet. With all the supply funnelled through one pipe, velocity jumps to 5 to 10 ft/s, the scour is far more aggressive, and — because you cleaned with a planned sequence — you use LESS water for a BETTER result. The GWCL SOP's instruction to 'isolate the area being flushed' is the first step of exactly this logic."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Conventional vs. Unidirectional Flushing",
              "caption": "Same hydrant, very different cleaning power. UDF trades a few extra valve operations for a large jump in scouring velocity and water saved.",
              "columns": [
                {
                  "head": "Conventional flush",
                  "items": [
                    "Open one hydrant/washout, let it run",
                    "Flow arrives from many directions",
                    "Velocity stays low: ~1 to 3 ft/s",
                    "Mediocre scour; deposits resettle",
                    "High water use per length cleaned",
                    "Little planning needed",
                    "Best for: quick odour/colour relief, post-repair clearing"
                  ]
                },
                {
                  "head": "Unidirectional flush (UDF)",
                  "items": [
                    "Close selected valves to isolate one path",
                    "All supply funnelled one direction",
                    "Velocity high: 5 to 10 ft/s",
                    "Strong scour; lifts biofilm & tuberculation",
                    "Less water per length cleaned",
                    "Needs a flushing plan & valve sequence",
                    "Best for: systematic mains cleaning, recurring quality complaints"
                  ]
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Exhaustive enumeration: everything that governs a successful flush"
          },
          {
            "type": "points",
            "title": "The full set of variables a flushing officer controls or must read",
            "items": [
              "Velocity achieved (V = Q/A) — the master variable; aim for >=2.5 ft/s, target 3 to 5 ft/s, UDF 5 to 10 ft/s.",
              "Available system pressure and residual pressure during flow — you must keep enough head to drive velocity AND keep the rest of the network positive (never let it fall toward zero or you risk back-siphonage).",
              "Pipe diameter — larger diameter dilutes velocity for a given flow; big mains need big flow or isolation.",
              "Pipe material and internal condition — old unlined cast iron tuberculates and needs higher velocity than smooth PVC/HDPE.",
              "Flow path / direction — flush from clean (source) toward dirty (dead ends), never the reverse, so you don't drag dirt into clean zones.",
              "Valve sequence and isolation — which valves close, in what order, to create one clean path (the heart of UDF).",
              "Outlet capacity — washout or hydrant must pass enough flow; a small outlet throttles velocity.",
              "Duration — for routine work GWCL flushes ~10 min, but the real stop signal is the endpoint, not the clock.",
              "Endpoint criteria — clear water, no visible sediment, no objectionable odour (and, after quality events, sample results meeting water-quality department recommendations).",
              "Discharge destination — flushed water directed into storm drains, away from property and traffic, dechlorinated where required.",
              "Rate of valve operation — open and close SLOWLY to prevent water hammer (surge pressure rises with how fast velocity changes).",
              "Customer notification & signage — affected customers told beforehand; 'Pipeline flushing by GWCL' signs posted.",
              "Documentation — record start time, stop time, and conditions on the flushing form for the network record.",
              "Health & safety — traffic control, PPE, secure open hydrant/washout, comply with GWCL H&S standards."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "The pre-flush to closeout sequence",
              "caption": "Maps the GWCL SOP into an ordered chain. Notice isolation comes before opening, and recording brackets the whole job.",
              "steps": [
                {
                  "label": "Plan & notify",
                  "sub": "Flushing plan, map, form; tell affected customers"
                },
                {
                  "label": "Stage tools",
                  "sub": "Valve key/pipe wrench; locate valves, hydrants, washouts"
                },
                {
                  "label": "Check pressure & velocity",
                  "sub": "Confirm adequate head to reach scouring velocity"
                },
                {
                  "label": "Isolate the area",
                  "sub": "Close valves to create one clean flow path (UDF logic)"
                },
                {
                  "label": "Open SLOWLY",
                  "sub": "Crack washout/hydrant open to avoid water hammer, then fully"
                },
                {
                  "label": "Flush to endpoint",
                  "sub": "Clear, no sediment, no odour; ~10 min routine; direct to storm drain"
                },
                {
                  "label": "Close SLOWLY",
                  "sub": "Throttle shut gently; record stop time"
                },
                {
                  "label": "Restore & report",
                  "sub": "Reopen valves, remove signage, submit flushing form"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Decision matrix: how long, how hard, and what success looks like"
          },
          {
            "type": "diagram",
            "spec": {
              "type": "matrix",
              "title": "Choosing the flushing effort",
              "caption": "X = how contaminated / how serious the trigger. Y = how aggressive a flush you must mount. Routine odour sits low-left; a post-burst contamination event sits top-right and demands isolation, sustained high velocity and lab confirmation.",
              "axes": {
                "x": [
                  "Minor / routine trigger",
                  "Serious / contamination event"
                ],
                "y": [
                  "Light flush (short, low effort)",
                  "Aggressive flush (isolate, high V, resample)"
                ]
              },
              "items": [
                {
                  "label": "Routine 10-min scheduled flush",
                  "x": 0.18,
                  "y": 0.2
                },
                {
                  "label": "Customer colour/odour complaint",
                  "x": 0.4,
                  "y": 0.42
                },
                {
                  "label": "Sediment build-up at dead end",
                  "x": 0.55,
                  "y": 0.6
                },
                {
                  "label": "Post-repair / pipe burst clearing",
                  "x": 0.7,
                  "y": 0.72
                },
                {
                  "label": "Non-potable intrusion / bacterial event",
                  "x": 0.9,
                  "y": 0.92
                }
              ]
            }
          },
          {
            "type": "svg",
            "title": "Why velocity, not time, does the cleaning",
            "caption": "Boundary shear drags deposits off the wall and rises with the square of velocity. Below ~2.5 ft/s the slow water leaves deposits in place; in the scouring band the wall is swept clean toward the open washout.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"flushing-3-14-flushing-water1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><marker id=\"flushing-3-14-flushing-arrow1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0 L10 5 L0 10 z\" fill=\"#0E6E6B\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Velocity sets the scouring force on the pipe wall</text><text x=\"24\" y=\"54\" font-size=\"12\" fill=\"#9AA3AE\">Top: slow water leaves deposits. Bottom: fast water shears them out.</text><g><text x=\"24\" y=\"96\" font-size=\"12\" font-weight=\"700\" fill=\"#C0392B\">LOW velocity &lt; 2.5 ft/s</text><rect x=\"24\" y=\"104\" width=\"600\" height=\"54\" rx=\"6\" fill=\"#E9EFF4\" stroke=\"#9AA3AE\"/><rect x=\"24\" y=\"104\" width=\"600\" height=\"14\" fill=\"url(#flushing-3-14-flushing-water1)\" opacity=\"0.5\"/><g fill=\"#7A5230\"><rect x=\"40\" y=\"144\" width=\"30\" height=\"10\" rx=\"3\"/><rect x=\"120\" y=\"146\" width=\"40\" height=\"8\" rx=\"3\"/><rect x=\"230\" y=\"144\" width=\"34\" height=\"10\" rx=\"3\"/><rect x=\"340\" y=\"146\" width=\"46\" height=\"8\" rx=\"3\"/><rect x=\"470\" y=\"144\" width=\"38\" height=\"10\" rx=\"3\"/><rect x=\"560\" y=\"146\" width=\"40\" height=\"8\" rx=\"3\"/></g><line x1=\"40\" y1=\"112\" x2=\"120\" y2=\"112\" stroke=\"#2980B9\" stroke-width=\"2\" marker-end=\"url(#flushing-3-14-flushing-arrow1)\"/><text x=\"640\" y=\"136\" font-size=\"12\" fill=\"#C0392B\" font-weight=\"700\">deposits stay</text></g><g><text x=\"24\" y=\"210\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">SCOURING velocity 3 to 10 ft/s</text><rect x=\"24\" y=\"218\" width=\"600\" height=\"54\" rx=\"6\" fill=\"#E9EFF4\" stroke=\"#9AA3AE\"/><rect x=\"24\" y=\"218\" width=\"600\" height=\"40\" fill=\"url(#flushing-3-14-flushing-water1)\" opacity=\"0.85\"/><g fill=\"#7A5230\" opacity=\"0.35\"><rect x=\"470\" y=\"260\" width=\"18\" height=\"7\" rx=\"3\"/><rect x=\"540\" y=\"261\" width=\"22\" height=\"6\" rx=\"3\"/></g><line x1=\"40\" y1=\"238\" x2=\"260\" y2=\"238\" stroke=\"#ffffff\" stroke-width=\"3\" marker-end=\"url(#flushing-3-14-flushing-arrow1)\"/><line x1=\"300\" y1=\"248\" x2=\"520\" y2=\"248\" stroke=\"#ffffff\" stroke-width=\"3\" marker-end=\"url(#flushing-3-14-flushing-arrow1)\"/><rect x=\"624\" y=\"218\" width=\"18\" height=\"54\" fill=\"#2C7A4B\"/><text x=\"648\" y=\"244\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">open</text><text x=\"648\" y=\"260\" font-size=\"12\" fill=\"#2C7A4B\" font-weight=\"700\">washout</text></g><text x=\"24\" y=\"308\" font-size=\"13\" fill=\"#1B3A5C\" font-weight=\"700\">Shear ∝ velocity²: double the velocity ≈ quadruple the cleaning force.</text>"
          },
          {
            "type": "svg",
            "title": "Same hydrant, two pipe sizes: why velocity collapses in big mains",
            "caption": "Velocity = flow ÷ area. The same 12 L/s that scours a 100 mm line at 1.5 m/s crawls through a 300 mm main at 0.17 m/s — far below the 0.91 m/s scour threshold. That is why UDF closes valves to force the flow through one small section at a time.",
            "viewBox": "0 0 760 350",
            "body": "<defs><linearGradient id=\"fl3vc-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><marker id=\"fl3vc-ah\" markerWidth=\"10\" markerHeight=\"10\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#FFFFFF\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"338\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">v = Q ÷ A : the same hydrant flow, two very different cleanings</text><g><text x=\"40\" y=\"78\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">100 mm main · Q = 12 L/s</text><rect x=\"40\" y=\"88\" width=\"420\" height=\"34\" rx=\"17\" fill=\"#9AA3AE\"/><rect x=\"44\" y=\"92\" width=\"412\" height=\"26\" rx=\"13\" fill=\"url(#fl3vc-water)\"/><line x1=\"80\" y1=\"105\" x2=\"300\" y2=\"105\" stroke=\"#FFFFFF\" stroke-width=\"4\" marker-end=\"url(#fl3vc-ah)\"/><text x=\"470\" y=\"110\" font-size=\"13\" font-weight=\"700\" fill=\"#2C7A4B\">v ≈ 1.5 m/s — SCOURS ✓</text></g><g><text x=\"40\" y=\"160\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">300 mm main · same Q = 12 L/s</text><rect x=\"40\" y=\"170\" width=\"420\" height=\"86\" rx=\"32\" fill=\"#9AA3AE\"/><rect x=\"44\" y=\"174\" width=\"412\" height=\"78\" rx=\"28\" fill=\"url(#fl3vc-water)\"/><line x1=\"80\" y1=\"213\" x2=\"150\" y2=\"213\" stroke=\"#FFFFFF\" stroke-width=\"4\" marker-end=\"url(#fl3vc-ah)\"/><path d=\"M70 240 Q260 252 430 244 L430 250 Q260 258 70 248 Z\" fill=\"#B59B6A\"/><text x=\"200\" y=\"238\" font-size=\"10.5\" fill=\"#FFF\">sediment stays put</text><text x=\"470\" y=\"208\" font-size=\"13\" font-weight=\"700\" fill=\"#C0392B\">v ≈ 0.17 m/s — TOO SLOW ✗</text><text x=\"470\" y=\"226\" font-size=\"11\" fill=\"#C0392B\">(9× larger area = 9× slower)</text></g><g><line x1=\"40\" y1=\"296\" x2=\"700\" y2=\"296\" stroke=\"#E0E6ED\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"308\" width=\"284\" height=\"12\" rx=\"6\" fill=\"#2C7A4B\"/><rect x=\"40\" y=\"308\" width=\"34\" height=\"12\" rx=\"6\" fill=\"#C0392B\"/><line x1=\"214\" y1=\"300\" x2=\"214\" y2=\"328\" stroke=\"#1B3A5C\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"222\" y=\"312\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1B3A5C\">0.91 m/s scour threshold</text><text x=\"40\" y=\"338\" font-size=\"10.5\" fill=\"#1B3A5C\">0.17 (300 mm) is far left of the line · 1.5 (100 mm) is well right — UDF exists to put YOUR flush on the right side</text></g>"
          },
          {
            "type": "h",
            "text": "Velocity targets — and an honest gap in the SOP"
          },
          {
            "type": "points",
            "title": "The numbers that decide whether flushing works",
            "items": [
              "≥ 0.91 m/s (3.0 ft/s): minimum scouring velocity — suspends and removes sand, silt and loose deposits.",
              "≥ 1.52 m/s (5.0 ft/s): the target for stripping cohesive biofilm off the pipe wall.",
              "< 0.3 m/s (1.0 ft/s): pure waste — moves water without cleaning anything.",
              "Keep below ~3 m/s (10 ft/s): beyond this, surge pressures hammer joints and thrust restraints.",
              "Mains ≥ 600 mm: high-velocity flushing becomes impractical — sources allow mechanical (broom/swab) cleaning instead."
            ]
          },
          {
            "type": "callout",
            "label": "Flag for GWCL",
            "text": "The SOP's stated 0.8 m/s for 15 minutes sits just BELOW the 0.91 m/s international scour threshold — water moves, but heavy sediment largely stays. Where hydraulics allow, push the section's velocity past 0.91 m/s (ideally toward 1.5 m/s on biofilm-prone lines) before calling it flushed."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Conventional vs unidirectional flushing (UDF)",
              "caption": "UDF channels the network's energy into one pipe run at a time — cleaner result, ~40% less water.",
              "columns": [
                {
                  "head": "Conventional",
                  "items": [
                    "Open a hydrant, let it run",
                    "Flow converges haphazardly",
                    "Treats the symptom (cloudy water)",
                    "Minimal planning — wrench and go",
                    "More water for less cleaning"
                  ]
                },
                {
                  "head": "Unidirectional (UDF)",
                  "items": [
                    "Close valves to force ONE flow path",
                    "Sequence from source outward",
                    "Hits true scouring velocity",
                    "Needs valve plans / hydraulic model",
                    "~40% less water; exercises valves too"
                  ]
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario: a colour complaint on a dead-end branch",
            "text": "A cluster of customers on a 100 mm (4-inch) dead-end branch off a district main report brown water each morning. The water-quality department issues a flushing plan. The officer pulls the distribution map, the flushing form, and a valve key, and locates the branch isolation valve and the end-of-line washout. STEP 1 — Notify the affected customers the day before and post 'Pipeline flushing by GWCL' signage. STEP 2 — Confirm the district main has adequate pressure so the branch can reach scouring velocity. STEP 3 — To force a clean single direction, close the cross-connecting valve so the branch is fed only from the clean district main toward the washout (unidirectional logic). STEP 4 — Crack the washout open SLOWLY to avoid water hammer, then open it fully; direct the discharge into the storm drain. STEP 5 — Record the start time on the form. The first water runs brown; the officer holds the flush. After about 9 minutes the discharge runs clear with no visible sediment and no objectionable odour — the SOP endpoint is met (well within the ~10-minute routine guide). STEP 6 — Close the washout SLOWLY and record the stop time. STEP 7 — Reopen the cross-connecting valve to restore normal supply, remove signage, and submit the completed flushing form. Because this followed a quality complaint, the officer also requests resampling so the water-quality department can confirm the fix and close the record."
          },
          {
            "type": "exercise",
            "prompt": "A 6-inch (150 mm) main must be flushed. The crew can only get a flow that produces about 1.5 ft/s through it from a single open hydrant — well below the 2.5 ft/s scouring threshold. Without bringing in extra water or a bigger source, what is the single most effective change the crew can make, and why does it work?",
            "answer": "Isolate the main by closing selected valves so the available supply is forced down ONE path to the open hydrant (unidirectional flushing). Velocity is V = Q/A; the crew can't easily raise Q, but by closing off the alternate paths they stop the flow from splitting, concentrating all of it through the target pipe. Funnelling the same supply through a single line raises the velocity in that line above the 2.5 ft/s scouring threshold, turning a wasteful low-shear rinse into an effective scour. It is the same physics behind UDF reaching 5 to 10 ft/s, and it typically uses less water too."
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "Stop thinking 'run it for 10 minutes.' Start thinking 'reach scouring velocity, then run until clear and odour-free.' Time is a guide; velocity is the cause and the clear, sediment-free, odour-free discharge is the proof."
          }
        ],
        "sources": [
          {
            "title": "AWWA C651-14, Disinfecting Water Mains (ANSI/AWWA) — minimum flushing/scouring velocity 2.5 ft/s and pipe-volume displacement guidance"
          },
          {
            "title": "AWWA M44, Distribution Valves: Selection, Installation, Field Testing, and Maintenance (3rd ed.) — valve operation and water-hammer avoidance"
          },
          {
            "title": "Antoun, E.N., 'Unidirectional Flushing: A Powerful Tool,' Journal AWWA, 1999 — UDF velocity bands (5 to 10 ft/s) and water savings"
          },
          {
            "title": "PNWS-AWWA, 'Distribution System Flushing: Conventional, Unidirectional' (technical presentation) — comparison of conventional vs. UDF velocities and scour"
          },
          {
            "title": "NotebookLM Deep Research synthesis — 29 imported sources",
            "note": "full Q&A in assets/gwcl-sop/research-notes.md"
          }
        ]
      },
      {
        "tier": 4,
        "title": "Connections & Mastery",
        "minutes": 10,
        "buildsOn": "Deep Dive",
        "recap": "You now understand flushing as a shear-stress problem: cleaning force rises with velocity squared, the scouring band is roughly 2.5 to 10 ft/s, and isolating the area (unidirectional flushing) is how you raise velocity without extra water. You can size a flush, choose its aggressiveness, and prove success by clear, sediment-free, odour-free discharge.",
        "teaser": "Flushing never stands alone. It is the cleanup crew after a burst, the proof step after disinfection, the partner of every valve and hydrant you operate. This page wires flushing into the rest of the GWCL toolkit and hands you a pocket cheat-sheet.",
        "blocks": [
          {
            "type": "lead",
            "text": "Flushing is the connective tissue of distribution work — almost every other SOP either triggers a flush, depends on one, or shares its hardware."
          },
          {
            "type": "h",
            "text": "How flushing connects to the other SOPs"
          },
          {
            "type": "points",
            "title": "Flushing's links across the GWCL distribution toolkit",
            "items": [
              "Pipe Bursts & Repairs: after any burst or repair the main may have ingested soil, bacteria or filth; flushing clears these contaminants before the pipe returns to service — flush until clear and odour-free (SOP 4.2 a&b).",
              "Disinfection (New / Repaired Mains): flushing is the bracketing step — you flush before disinfection to remove construction debris, and again after chlorination to purge the heavily chlorinated water and confirm clean, safe water (links directly to AWWA C651).",
              "Pipe Laying / New Mains: freshly laid pipe carries sand, jointing debris and offcuts; an initial high-velocity flush displaces several pipe volumes before the main is commissioned.",
              "Pressure Testing: pressure testing checks the new line holds; flushing then cleans it — the two together qualify a new main for service.",
              "Valves & Hydrants: flushing IS valve and hydrant operation — isolation valves create the unidirectional path, the hydrant/washout is the discharge point, and every one must be opened and closed SLOWLY to avoid water hammer. Regular flushing also exercises these valves and reveals seized or buried ones.",
              "Metering: a clean main protects meters from sediment that fouls measuring chambers and biases readings; flushing upstream of a meter installation protects the asset.",
              "New Service Connections: tapping a main can introduce debris and momentarily drop pressure (intrusion risk); flushing the affected length restores quality before the customer is served.",
              "Water Quality sampling: flushing both responds to bad sample results and is verified by resampling — the water-quality department's recommendations open and close the loop."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "hierarchy",
              "title": "Flushing at the hub",
              "caption": "Flushing sits at the centre of the distribution lifecycle, triggered by some SOPs and serving as the proof or cleanup step for others.",
              "root": {
                "label": "FLUSHING"
              },
              "children": [
                {
                  "label": "Pipe Bursts & Repairs",
                  "sub": "Clear contaminants after intrusion"
                },
                {
                  "label": "Disinfection",
                  "sub": "Flush before AND after chlorination"
                },
                {
                  "label": "Pipe Laying / New Mains",
                  "sub": "Purge construction debris"
                },
                {
                  "label": "Pressure Testing",
                  "sub": "Clean the qualified new line"
                },
                {
                  "label": "Valves & Hydrants",
                  "sub": "Isolation path + discharge point"
                },
                {
                  "label": "Metering",
                  "sub": "Protect meters from sediment"
                },
                {
                  "label": "New Service Connections",
                  "sub": "Restore quality after tapping"
                },
                {
                  "label": "Water Quality Sampling",
                  "sub": "Trigger in, resample out"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Pocket cheat-sheet"
          },
          {
            "type": "steps",
            "title": "GWCL flushing — field run-card",
            "items": [
              "PLAN: get flushing plan from water-quality dept; pull distribution map + flushing form; locate valves, hydrants, washouts; carry valve key/pipe wrench.",
              "NOTIFY: tell affected customers beforehand; post 'Pipeline flushing by GWCL' signage.",
              "CHECK: confirm adequate pressure & velocity in the network before you start.",
              "ISOLATE: close valves to create ONE clean path (source -> dead end). This is how you reach scouring velocity.",
              "OPEN SLOWLY: crack the washout/hydrant to avoid water hammer, then open fully. Direct discharge to a storm drain.",
              "RECORD START: write the start time on the flushing form.",
              "FLUSH TO ENDPOINT: routine ~10 min; STOP only when water is clear, no visible sediment, no objectionable odour. After repairs, same endpoint. After quality events, follow water-quality dept recommendations.",
              "CLOSE SLOWLY: throttle the outlet shut gently; record the stop time.",
              "RESTORE & REPORT: reopen isolation valves, remove signage, submit the flushing form; request resampling if triggered by a quality issue.",
              "REMEMBER THE NUMBERS: target >=2.5 ft/s (scour threshold), 3 to 5 ft/s effective, 5 to 10 ft/s for UDF; flush low-pressure side LAST so you never let the network go negative."
            ]
          },
          {
            "type": "exercise",
            "prompt": "A new 200 mm main has just passed its pressure test. List, in order, the SOP steps that should happen BEFORE the first customer is served, and say where flushing appears in that chain.",
            "answer": "Order: (1) Pipe laying complete, (2) Pressure testing — confirms the line holds, (3) Initial flushing — displace construction debris/sand at high velocity (several pipe volumes), (4) Disinfection — chlorinate per AWWA C651, (5) Post-disinfection flushing — purge the heavily chlorinated water until quality is acceptable, (6) Water-quality sampling — confirm safe, (7) Connect & serve customers. Flushing appears TWICE: once after pressure testing to clean the new line, and again after disinfection to remove the chlorinated water — it brackets the disinfection step."
          },
          {
            "type": "exercise",
            "prompt": "During a conventional flush of a looped zone, a dispatcher radios that customers two streets away just lost pressure and reported a brief dirty-water event at their taps. What most likely went wrong, and what two changes prevent it next time?",
            "answer": "The open hydrant pulled so much flow that it dropped pressure across the loop and reversed/accelerated flow through nearby pipes, dragging settled sediment toward those customers (and risking intrusion at the low-pressure point). Prevent it by: (1) switching to UNIDIRECTIONAL flushing — isolate the target so you don't disturb live customer mains and you control the direction of dirty water; and (2) monitoring residual pressure and flushing the lower-pressure/downstream areas LAST, keeping the network positive and always pushing dirty water toward, not away from, the open outlet. Notifying customers beforehand (per SOP) would also have softened the impact."
          },
          {
            "type": "callout",
            "label": "Mastery check",
            "text": "You have mastered flushing when you can walk up to any main and answer four questions before opening a valve: (1) Where is my clean source and where is my dirty exit? (2) Which valves do I close to make ONE path and reach scouring velocity? (3) How will I keep the rest of the network's pressure positive while I do it? (4) What clear, sediment-free, odour-free discharge — and which form entries and resample — will prove I'm done? If you can answer all four, you're not just running water; you're cleaning the network on purpose."
          }
        ],
        "sources": []
      }
    ]
  },
  {
    "id": "valves",
    "name": "Valves & Fire Hydrants",
    "summary": "Isolation, air release, washouts, pressure control and firefighting offtakes.",
    "cards": [
      {
        "q": "When does GWCL specify gate (sluice) valves versus butterfly valves for isolation?",
        "a": "Gate valves are used to isolate small-diameter pipes below 400mm; butterfly valves are used for large-diameter pipes (400mm and above). Gate valves give a full-bore, straight-through path with minimal head loss when fully open."
      },
      {
        "q": "Where must isolation valves be installed on a GWCL network, and at what spacing?",
        "a": "At every junction in the pipe network, and at regular intervals of one kilometre along distribution pipelines, so any single stretch can be shut off for repairs without dewatering the whole district."
      },
      {
        "q": "What is GWCL's rule on the direction of operation for isolation valves?",
        "a": "All isolation valves in a system shall be operated in the same direction: clockwise to close and anti-clockwise to open. A uniform convention prevents an operator from accidentally cracking open a valve they believe they are shutting."
      },
      {
        "q": "When does GWCL specify resilient-seal valves versus metal-to-metal seal valves?",
        "a": "Resilient-seal valves are used where a valve is opened frequently or stays open most of the time (everyday isolation). Critical valves that stay closed most of the time, such as scour or DMA isolation valves, should use metal-to-metal seals, which resist debris damage and water-hammer better over long closed periods."
      },
      {
        "q": "How must valves be transported and stored before installation, per GWCL?",
        "a": "Keep the valve in its factory packaging in the OPEN position until installation, and never expose it continuously to direct sunlight. Storing open protects the resilient seat from taking a permanent set, and shade protects rubber and elastomer parts from UV degradation."
      },
      {
        "q": "Why must isolation valves be opened and closed slowly, especially on large pipelines?",
        "a": "To prevent water hammer (the pressure surge from suddenly stopping a moving column of water). Valves on pipes with a water-hammer risk shall be fitted with gearboxes or actuators that regulate the closing speed."
      },
      {
        "q": "Why does GWCL forbid using a gate valve to isolate a pipe for pressure testing above its rating?",
        "a": "Test pressures that exceed the valve's operational rating can damage the valve seals. The valve is a sealing component rated for service pressure, not a high-pressure test bulkhead."
      },
      {
        "q": "What is the purpose of air valves, and where on a pipeline are they needed?",
        "a": "Air valves control air into and out of the system. They are needed at high points in the pipe profile, where the pipe bends downwards, and at regular intervals along straight runs, plus near isolation and check valves where draining can create negative pressure."
      },
      {
        "q": "What is GWCL's rule of thumb for a 'pronounced' high point, and how are air valves sized?",
        "a": "A high point is pronounced if it sits 3m or more above the low points immediately before or after it. Air valves are sized using 0.25 x DN as a guide, where DN is the nominal pipe diameter (so a 600mm main takes roughly a 150mm air valve)."
      },
      {
        "q": "What fittings does GWCL require to install an air valve on a pipe of diameter 50mm or less versus greater than 50mm?",
        "a": "For 50mm or less: a saddle of appropriate size, 2 nipples, a stop cork, thread tape, insertion rubber and the air valve. For greater than 50mm: the air valve, a sluice valve, a flanged tee, insertion rubber, bolts and nuts, plus couplings (uPVC/AC) or maxi-fit adaptor with stub end and backing ring (HDPE)."
      },
      {
        "q": "What is a washout (scour) valve used for during valve installation?",
        "a": "Before cutting into a main, the section is isolated by closing the nearest isolation valve(s) and then drained by opening the nearest wash-out valve, so the trench can be worked dry. Scour/washout valves also flush sediment from low points."
      },
      {
        "q": "After installing a valve, what protection and commissioning steps does GWCL require before backfilling?",
        "a": "Dewater the trench, subject the joint to low pressure to check for leaks (increasing gradually), open the valve 100% to flush the line clean, cast concrete thrust blocks to hold the valve, let them cure, then backfill and compact. A guard pipe and cover or a valve chamber must protect the valve."
      }
    ],
    "digests": [
      {
        "tier": 1,
        "title": "The Gist",
        "minutes": 2,
        "buildsOn": "",
        "recap": "",
        "teaser": "Four small fittings decide whether you can fix a burst on one street or have to dry out half a town.",
        "blocks": [
          {
            "type": "lead",
            "text": "Valves and hydrants are the network's switches and taps: they let you isolate a length of pipe, bleed trapped air, drain a low point, and pull water for firefighting without ever shutting the whole system down."
          },
          {
            "type": "points",
            "title": "What to carry in your head",
            "items": [
              "Isolation (gate/butterfly) valves are the on/off switches: gate valves below 400mm, butterfly valves at 400mm and above. Put one at every junction and one every kilometre on distribution mains.",
              "All isolation valves turn the same way: clockwise to close, anti-clockwise to open. Open and close slowly to avoid water hammer.",
              "Air valves sit at high points and downward bends to let air out when filling and air in when draining; size them at roughly 0.25 x the pipe diameter (DN).",
              "Washout (scour) valves sit at low points to drain and flush a main; you open the nearest one to dewater a section before cutting in.",
              "Seat choice matters: resilient seats for valves worked often or left open; metal-to-metal seats for critical valves left closed (scour, DMA).",
              "Fire hydrants are firefighting offtakes that double as flushing points; every new valve sits on thrust blocks and is protected by a chamber or guard pipe."
            ]
          }
        ],
        "sources": []
      },
      {
        "tier": 2,
        "title": "Core Mechanics",
        "minutes": 9,
        "buildsOn": "The Gist",
        "recap": "You know the four valve families: isolation switches, air valves at high points, washouts at low points, and hydrants as offtakes. Now we see how each one actually works and how GWCL installs it.",
        "teaser": "A pipe network is a tree of water under pressure. Valves are how you prune one branch without killing the tree.",
        "blocks": [
          {
            "type": "lead",
            "text": "Every valve in the network exists to answer one question: how do I take control of the water in THIS length of pipe, on purpose, without disturbing the water in the rest?"
          },
          {
            "type": "h",
            "text": "The analogy: a building's electrical panel"
          },
          {
            "type": "p",
            "text": "Think of the distribution network as the wiring of a large building and the treated water as the current. The isolation valves are the breakers in the panel: flip one and a single circuit goes dead while the rest of the building stays lit. The air valves are like the little vents on a radiator that let trapped air hiss out so the water can actually flow. The washout valves are the drain plugs at the lowest point of each circuit. And the fire hydrant is the heavy-duty socket on the wall that the fire service plugs into. Lose any one of these and you are forced to 'switch off the whole building' just to work on one room."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "How the four valve families divide the work",
              "caption": "Each family controls a different thing: flow, air, drainage, and offtake. Together they let you operate any one section in isolation.",
              "steps": [
                {
                  "label": "Isolation valve",
                  "sub": "Shuts/opens flow. Gate <400mm, butterfly >=400mm. At junctions + every 1km."
                },
                {
                  "label": "Air valve",
                  "sub": "Lets air out when filling, in when draining. At high points & downward bends. Size 0.25 x DN."
                },
                {
                  "label": "Washout / scour valve",
                  "sub": "Drains & flushes the main. At low points. Opened to dewater before cutting in."
                },
                {
                  "label": "Fire hydrant",
                  "sub": "Firefighting offtake; doubles as a flushing point for water quality."
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Why a gate valve below 400mm, a butterfly above"
          },
          {
            "type": "p",
            "text": "A gate valve drives a flat wedge straight down across the bore. Fully raised, the bore is completely clear, so a fully open gate valve adds almost no head loss and lets you pass a flushing pig or sponge ball. But on a large main the wedge becomes huge, heavy and expensive, and the chamber to house it grows accordingly. A butterfly valve instead rotates a disc on a central shaft; it is compact and cheap on big diameters, but that disc always sits in the flow, so it suits large mains where the slight obstruction is acceptable. Hence GWCL's split: gate (sluice) valves for small pipes under 400mm, butterfly valves for the large ones."
          },
          {
            "type": "svg",
            "title": "Inside an isolation valve: wedge vs disc",
            "caption": "Left: a gate valve's wedge lifts clear of the bore for full flow. Right: a butterfly's disc rotates in the flow, compact but always partly in the path.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"valves-2-6-valves-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Isolation valve internals: gate wedge vs butterfly disc</text><text x=\"150\" y=\"62\" font-size=\"13\" font-weight=\"700\" fill=\"#0E6E6B\">GATE VALVE (small mains &lt;400mm)</text><rect x=\"60\" y=\"150\" width=\"280\" height=\"44\" fill=\"url(#valves-2-6-valves-water)\"/><rect x=\"60\" y=\"150\" width=\"280\" height=\"44\" fill=\"none\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><rect x=\"176\" y=\"86\" width=\"44\" height=\"40\" fill=\"#9AA3AE\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><line x1=\"198\" y1=\"70\" x2=\"198\" y2=\"86\" stroke=\"#1B3A5C\" stroke-width=\"4\"/><circle cx=\"198\" cy=\"66\" r=\"9\" fill=\"#E0E6ED\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><text x=\"150\" y=\"140\" font-size=\"11\" fill=\"#2C7A4B\">wedge lifted clear</text><path d=\"M120 172 L300 172\" stroke=\"#FFFFFF\" stroke-width=\"2\" marker-end=\"url(#valves-2-6-valves-arrow)\"/><text x=\"150\" y=\"214\" font-size=\"11\" fill=\"#1B3A5C\">full clear bore = low head loss, pig can pass</text><defs><marker id=\"valves-2-6-valves-arrow\" markerWidth=\"10\" markerHeight=\"10\" refX=\"8\" refY=\"5\" orient=\"auto\"><path d=\"M0 0 L8 5 L0 10 z\" fill=\"#FFFFFF\"/></marker></defs><line x1=\"390\" y1=\"70\" x2=\"390\" y2=\"270\" stroke=\"#E0E6ED\" stroke-width=\"2\"/><text x=\"470\" y=\"62\" font-size=\"13\" font-weight=\"700\" fill=\"#0E6E6B\">BUTTERFLY VALVE (large mains &gt;=400mm)</text><rect x=\"430\" y=\"150\" width=\"280\" height=\"44\" fill=\"url(#valves-2-6-valves-water)\"/><rect x=\"430\" y=\"150\" width=\"280\" height=\"44\" fill=\"none\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><line x1=\"570\" y1=\"128\" x2=\"570\" y2=\"216\" stroke=\"#1B3A5C\" stroke-width=\"3\"/><circle cx=\"570\" cy=\"172\" r=\"6\" fill=\"#9AA3AE\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><rect x=\"560\" y=\"130\" width=\"20\" height=\"84\" rx=\"6\" fill=\"#9AA3AE\" stroke=\"#1B3A5C\" stroke-width=\"2\" transform=\"rotate(22 570 172)\"/><text x=\"455\" y=\"240\" font-size=\"11\" fill=\"#C0392B\">disc always sits in the flow path</text><text x=\"455\" y=\"258\" font-size=\"11\" fill=\"#1B3A5C\">compact &amp; cheap on big diameters</text>"
          },
          {
            "type": "h",
            "text": "Installing a valve on a live main, the GWCL way"
          },
          {
            "type": "steps",
            "title": "Cut-in sequence (uPVC main shown; HDPE/steel weld a flange first)",
            "items": [
              "Confirm materials (valve, maxi-fit adaptors, insertion rubber) meet technical specification, and mark the exact position on the main.",
              "Isolate the section by closing the nearest isolation valve(s), then drain it by opening the nearest wash-out valve.",
              "Expose the main, then measure, mark and cut out the pipe section for the new valve.",
              "Slide a maxi-fit adaptor onto one cut end; insert a gasket between the other adaptor and the valve and tighten bolts to the required torque.",
              "Position the coupled valve-and-adaptor vertically, slide it onto the other cut end, and tighten all maxi-fit bolts to grip the pipe.",
              "Dewater the trench, apply low pressure to check for leaks, then open the valve 100% to flush the line clean.",
              "Cast concrete thrust blocks to hold the valve, let them cure, then backfill and compact.",
              "Protect the valve with a guard pipe and cover, or a valve chamber."
            ]
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "Store and ship the valve OPEN in its factory packaging and keep it out of direct sunlight. An open wedge keeps the resilient seat from taking a permanent set, and shade saves the rubber from UV. A valve that arrives closed and sun-baked may leak the day it goes in the ground."
          },
          {
            "type": "h",
            "text": "Air valves: the small fittings that stop a main from choking on itself"
          },
          {
            "type": "p",
            "text": "Water carries dissolved air, and air comes out of solution and collects at every high point and downward bend. An air pocket shrinks the flow area like a clot in an artery; in bad cases it can air-bind a main and stop flow entirely. Worse, when you drain a pipe the falling water column tries to pull a vacuum that can collapse a thin-walled pipe. The air valve answers both: it lets air OUT while the main fills and runs under pressure, and lets air IN when the main is drained so no vacuum forms. GWCL places them at pronounced high points (3m or more above the neighbouring low points), at downward bends, at intervals on straight runs, and near isolation and check valves where draining creates negative pressure. Size them at about 0.25 x DN."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Pick the seat to match the duty",
              "caption": "GWCL rule: resilient seats where a valve works often or stays open; metal-to-metal where it stays shut and must survive debris and surge.",
              "columns": [
                {
                  "head": "Resilient-seal valve",
                  "items": [
                    "Use where opened frequently or open most of the time",
                    "Soft EPDM seat gives drop-tight closure on everyday isolation",
                    "Wedge bottom lets sand/pebbles pass",
                    "Typical: routine distribution isolation valves"
                  ]
                },
                {
                  "head": "Metal-to-metal seal valve",
                  "items": [
                    "Use for critical valves closed most of the time",
                    "Resists debris damage and water-hammer over long closed periods",
                    "More durable, fewer failure modes",
                    "Typical: scour valves and DMA isolation valves"
                  ]
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "GWCL scenario: a burst on a 300mm distribution main",
            "text": "A 300mm uPVC main bursts mid-block. Because GWCL placed isolation valves at the junctions and at 1km spacing, the operator closes the two nearest valves (clockwise, slowly, to avoid water hammer) and opens the washout at the local low point to drain the section. Only the houses on that loop lose supply; the rest of the DMA stays pressurised. The crew cuts in a repair, refills slowly while the high-point air valve bleeds off the trapped air, checks for leaks at low pressure, then re-opens the isolation valves anti-clockwise and slowly. Without the planned valves, that single burst would have meant draining the whole district."
          },
          {
            "type": "exercise",
            "prompt": "A 600mm steel transmission main has a pronounced high point. Two questions: (a) roughly what size air valve does the GWCL rule of thumb suggest, and (b) why must the air valve also admit air, not just release it?",
            "answer": "(a) 0.25 x DN = 0.25 x 600 = 150mm air valve. (b) When the main is drained or a downstream valve is shut, the receding water column tries to pull a vacuum (negative pressure). If air cannot get back in, that vacuum can buckle or collapse the pipe and can also draw in contamination through any opening. So the air valve must let air IN on draining as well as OUT on filling, which is why GWCL also places them near isolation and check valves where negative pressures may occur."
          }
        ],
        "sources": []
      },
      {
        "tier": 3,
        "title": "Deep Dive",
        "minutes": 20,
        "buildsOn": "Core Mechanics",
        "recap": "You already know the cast: gate/sluice valves shut off or pass flow within pressure limits, butterfly valves take over at 400 mm and above, isolation valves sit at junctions and every 1 km, air valves breathe at high points, washouts flush at low points, and fire hydrants are firefighting offtakes that must be exercised. You also know the GWCL golden rule: every isolation valve turns the SAME way, clockwise to close.",
        "teaser": "Now we go under the bonnet. WHY does a valve control flow without ever adding energy? WHY does slamming one shut crack a main 200 m away? First principles, decision matrices, two GWCL worked scenarios, and bespoke sketches of water-hammer and an air valve at a summit.",
        "blocks": [
          {
            "type": "lead",
            "text": "A valve is the only place in a buried pipe network where a human hand reaches in and changes the flow. Master the valve and you master isolation, draining, flushing, pressure and surge. Misunderstand it and you flood a street, seize a scour, or shatter a main."
          },
          {
            "type": "h",
            "text": "First principles: a valve subtracts, it never adds"
          },
          {
            "type": "p",
            "text": "Water in a GWCL main is already carrying energy: the pressure head delivered by the pumping station or the elevation of the reservoir. That energy is what pushes the water along. A valve has NO motor, NO pump, NO power supply. So it cannot give the water a single extra joule. The only thing a valve can do is get in the way."
          },
          {
            "type": "p",
            "text": "Open the valve and the waterway is as wide as the pipe; the water barely notices the device is there, so almost no energy is lost across it. Start to close it and you shrink the opening. To squeeze the same flow through a smaller hole the water must speed up locally, and that fast jet then tumbles into turbulence on the far side. That turbulence is energy thrown away. The pressure DOWNSTREAM drops, and because less energy is now available to move water, the flow falls. Close it fully and the obstruction is total: zero opening, zero flow."
          },
          {
            "type": "callout",
            "label": "The one idea to keep",
            "text": "A valve controls flow by OBSTRUCTION, converting the pipe's existing energy into wasted turbulence. It is a throttle, not a pump. Everything else, from why butterflies suit big mains to why slamming one is dangerous, follows from this."
          },
          {
            "type": "h",
            "text": "Analogy: the valve is a thumb on a garden hose"
          },
          {
            "type": "p",
            "text": "Picture watering a garden. The tap is wide open, supplying steady pressure, exactly like a GWCL pumping station feeding the main. Now press your thumb over the hose end. You added no power; your thumb is not a pump. Yet the stream changes dramatically. Cover most of the opening and the water screams out as a thin, fast jet, the same local acceleration a half-shut gate valve creates, while the flow filling your bucket actually drops. Cover it completely and flow stops dead."
          },
          {
            "type": "p",
            "text": "Two lessons travel straight from your thumb to a DN300 gate valve. First, the device only ever takes energy away; it cannot create flow. Second, and this is the dangerous one: if you whip your thumb off, or clamp it down, FAST, you feel a thud in the hose. On a 1 km GWCL main that thud is a destructive pressure surge. The thumb teaches the whole section, including water hammer."
          },
          {
            "type": "h",
            "text": "Why the type changes with size, seal and duty"
          },
          {
            "type": "p",
            "text": "A gate valve lifts a solid wedge straight up out of the waterway, giving a clean, full-bore, low-loss opening, ideal when fully open most of the time. But a big wedge for a 600 mm main is heavy, tall and slow to wind. A butterfly valve instead rotates a disc on a central shaft through 90 degrees; it is compact, light and quick even at large diameters. That is the whole reason the GWCL SOP draws the line at 400 mm: gates below, butterflies at 400 mm and above."
          },
          {
            "type": "p",
            "text": "The seal follows the duty cycle. A resilient (rubber-faced) seal closes soft and tight and tolerates repeated operation, so the SOP puts it where valves are opened frequently or sit open most of the time. A metal-to-metal seat is robust and bites through grit but is less forgiving, so the SOP reserves it for critical valves closed most of the time, scour valves and DMA boundary isolations."
          },
          {
            "type": "points",
            "title": "Exhaustive enumeration: every valve job in a GWCL distribution network",
            "items": [
              "GATE / SLUICE VALVE — solid wedge lifts clear of a full bore; low head loss when open; the SOP's choice to ISOLATE small-diameter mains under 400 mm.",
              "BUTTERFLY VALVE — disc rotates 90 degrees on a shaft; compact, light, quick; the SOP's choice for LARGE-diameter mains 400 mm and above.",
              "ISOLATION VALVE (a duty) — any gate/butterfly placed at junctions and every 1 km so a length of main can be shut off for repair; ALL turn clockwise to close.",
              "AIR-RELEASE VALVE (small orifice) — continuously bleeds small pockets of air that collect at high points WHILE the main is pressurised and flowing.",
              "AIR / VACUUM VALVE (large orifice) — exhausts large volumes of air during filling and, crucially, ADMITS air during draining or a burst to stop a vacuum collapsing the pipe.",
              "COMBINATION AIR VALVE — one body doing both jobs (large + small orifice); the workhorse air valve at a summit on a transmission main.",
              "WASHOUT / SCOUR VALVE — sits at LOW points; opened to flush accumulated sediment to waste; metal-seated because it is shut most of the time against grit.",
              "RESILIENT-SEAL valves (a seat choice) — rubber-faced soft close for valves OPENED FREQUENTLY or open most of the time.",
              "METAL-TO-METAL-SEAL valves (a seat choice) — for CRITICAL valves CLOSED most of the time (scour, DMA isolation).",
              "PRESSURE-REDUCING / CONTROL VALVE — deliberately held part-open to drop downstream pressure for a DMA; first-principles obstruction put to work continuously.",
              "FIRE HYDRANT (pillar or underground) — a dedicated firefighting offtake on the main; must stay accessible, marked, exercised, flushed and flow-tested."
            ]
          },
          {
            "type": "points",
            "title": "Exhaustive enumeration: why a GWCL valve fails, and the SOP rule that prevents it",
            "items": [
              "SEIZURE FROM NEGLECT — a valve never exercised corrodes solid and will not turn in an emergency. Fix: exercise periodically and record position.",
              "BURIED OR LOST — chamber paved over, box silted, no marker; the valve effectively does not exist. Fix: keep chambers accessible and marked.",
              "WRONG SEAT FOR THE DUTY — a resilient seat on a gritty scour leaks by; a metal seat on a frequently-cycled valve wears. Fix: match seal to duty.",
              "STORED/INSTALLED CLOSED OR SUN-DAMAGED — rubber seats take a set or perish. Fix: store in factory packaging, OPEN, out of sunlight.",
              "NO / FAILED THRUST BLOCK — unbalanced thrust shoves the valve and joints; the assembly creeps and leaks. Fix: cast thrust blocks and let them CURE.",
              "WATER-HAMMER DAMAGE — closing too fast spikes pressure and can split the body or crack the main. Fix: close SLOWLY.",
              "AIR-LOCK FROM A MISSING / SEIZED AIR VALVE — trapped air at a high point throttles flow and worsens surge. Fix: working air valves at every high point.",
              "VACUUM COLLAPSE ON DRAINING — drain a main with no air-inlet and atmospheric pressure crushes thin-wall pipe. Fix: air/vacuum valve admits air on draining.",
              "OPERATED THE WRONG WAY / OVER-TORQUED — guessing direction strips the stem or jams a half-shut valve. Fix: ALL isolation valves clockwise-to-close.",
              "WRONG-SIZE OFFTAKE — a butterfly forced onto a sub-400 mm main, or a gate on a 600 mm; poor fit, poor seal. Fix: honour the 400 mm rule."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "GWCL valve selection: pick the body and the seat",
              "columns": [
                {
                  "head": "GATE / SLUICE",
                  "items": [
                    "Use: ISOLATE mains < 400 mm",
                    "Motion: wedge lifts straight up",
                    "Open: full bore, low loss",
                    "Strength: clean shut-off, simple",
                    "Watch: tall, heavy, slow on big mains"
                  ]
                },
                {
                  "head": "BUTTERFLY",
                  "items": [
                    "Use: mains >= 400 mm",
                    "Motion: disc rotates 90 degrees",
                    "Open: disc sits in flow (small loss)",
                    "Strength: compact, light, quick",
                    "Watch: disc always in the waterway"
                  ]
                },
                {
                  "head": "RESILIENT SEAL",
                  "items": [
                    "Use: opened FREQUENTLY",
                    "Close: soft rubber, drop-tight",
                    "Strength: tolerates cycling",
                    "Watch: keep out of sun; store open",
                    "Example: routine isolation"
                  ]
                },
                {
                  "head": "METAL-TO-METAL",
                  "items": [
                    "Use: CRITICAL, closed most of time",
                    "Close: hard seat, bites grit",
                    "Strength: durable long-term shut-off",
                    "Watch: less forgiving on cycling",
                    "Example: SCOUR & DMA isolation"
                  ]
                }
              ],
              "caption": "Body size follows diameter (the 400 mm rule); seat material follows duty cycle (how often it moves vs how long it stays shut)."
            }
          },
          {
            "type": "diagram",
            "spec": {
              "type": "matrix",
              "title": "Choosing a seal: cycling frequency vs time-spent-closed",
              "axes": {
                "x": [
                  "Rarely operated",
                  "Operated frequently"
                ],
                "y": [
                  "Closed most of time",
                  "Open most of time"
                ]
              },
              "items": [
                {
                  "label": "Resilient: routine isolation",
                  "x": 0.78,
                  "y": 0.82
                },
                {
                  "label": "Resilient: consumer feed",
                  "x": 0.85,
                  "y": 0.55
                },
                {
                  "label": "Metal: DMA boundary",
                  "x": 0.2,
                  "y": 0.18
                },
                {
                  "label": "Metal: scour / washout",
                  "x": 0.35,
                  "y": 0.12
                },
                {
                  "label": "Air valve at high point",
                  "x": 0.5,
                  "y": 0.9
                }
              ],
              "caption": "Top-right (open and worked often) calls for a resilient seal; bottom-left (shut for long spells, exposed to grit) calls for a metal-to-metal seat."
            }
          },
          {
            "type": "h",
            "text": "The danger hiding in 'just close the valve': water hammer"
          },
          {
            "type": "p",
            "text": "Flowing water has momentum, a moving mass that does not want to stop. Shut a valve gradually and the water decelerates gently. Shut it FAST and you slam the door on a moving train. The water nearest the valve stops first and the water behind piles into it, converting its momentum into a sudden pressure spike that races back up the main as a shock wave. On a long GWCL transmission main it can exceed normal pressure several times over and split a fitting, crack the pipe or blow a joint."
          },
          {
            "type": "p",
            "text": "The size of the spike is captured by the Joukowsky relation: the pressure rise equals fluid density times the pressure-wave speed times the change in velocity. Read it plainly: the FASTER you kill the flow, the bigger the surge. The cure is a habit, not a gadget: close slowly, and let air valves admit/expel air so no trapped pocket sharpens the blow."
          },
          {
            "type": "svg",
            "title": "Water hammer on sudden valve closure",
            "caption": "Moving water has momentum. Slam the gate shut and that momentum becomes a pressure shock wave that travels back up the main. The Joukowsky relation says faster closure means a bigger spike, so always close slowly.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"valves-3-18-valves-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><linearGradient id=\"valves-3-18-valves-surge\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#C0392B\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#C0392B\" stop-opacity=\"0.85\"/></linearGradient><marker id=\"valves-3-18-valves-arrow\" markerWidth=\"10\" markerHeight=\"10\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#1B3A5C\"/></marker><marker id=\"valves-3-18-valves-arrowR\" markerWidth=\"10\" markerHeight=\"10\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#C0392B\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">WATER HAMMER: sudden valve closure sends a shock back up the main</text><rect x=\"40\" y=\"120\" width=\"560\" height=\"70\" rx=\"6\" fill=\"url(#valves-3-18-valves-water)\" stroke=\"#0E4F73\"/><text x=\"60\" y=\"110\" font-size=\"12\" fill=\"#1B3A5C\">PUMP / RESERVOIR feeds the main from the left</text><line x1=\"90\" y1=\"155\" x2=\"230\" y2=\"155\" stroke=\"#FFFFFF\" stroke-width=\"3\" marker-end=\"url(#valves-3-18-valves-arrow)\"/><text x=\"110\" y=\"148\" font-size=\"12\" fill=\"#EAF4FB\">flow had momentum</text><g><rect x=\"600\" y=\"104\" width=\"26\" height=\"102\" rx=\"4\" fill=\"#1B3A5C\"/><rect x=\"598\" y=\"150\" width=\"30\" height=\"12\" fill=\"#C0392B\"/><line x1=\"613\" y1=\"104\" x2=\"613\" y2=\"70\" stroke=\"#1B3A5C\" stroke-width=\"5\"/><circle cx=\"613\" cy=\"66\" r=\"12\" fill=\"none\" stroke=\"#1B3A5C\" stroke-width=\"5\"/><text x=\"576\" y=\"230\" font-size=\"13\" font-weight=\"700\" fill=\"#C0392B\">GATE SLAMMED SHUT</text></g><rect x=\"360\" y=\"120\" width=\"240\" height=\"70\" fill=\"url(#valves-3-18-valves-surge)\"/><path d=\"M360,90 C420,70 470,70 520,90\" fill=\"none\" stroke=\"#C0392B\" stroke-width=\"3\" marker-start=\"url(#valves-3-18-valves-arrowR)\"/><text x=\"388\" y=\"82\" font-size=\"13\" font-weight=\"700\" fill=\"#C0392B\">pressure shock travels UPSTREAM</text><rect x=\"40\" y=\"244\" width=\"680\" height=\"70\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#E0E6ED\"/><text x=\"56\" y=\"268\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\">Joukowsky relation</text><text x=\"56\" y=\"290\" font-size=\"14\" fill=\"#0E6E6B\">pressure rise = density &amp; wave-speed &amp; (change in velocity), so spike grows with closure SPEED</text><text x=\"56\" y=\"308\" font-size=\"12\" fill=\"#C0392B\">Cure: close SLOWLY; keep air valves working. A fast stop on a long main can crack pipe, fitting or joint.</text>"
          },
          {
            "type": "h",
            "text": "The high-point problem: trapped air, and the valve that fixes it"
          },
          {
            "type": "p",
            "text": "A buried main rises and falls with the ground. Air, lighter than water, drifts to the summits and collects there. A pocket of trapped air narrows the effective waterway, exactly like a half-shut valve nobody installed, and throttles the flow (an air-lock); it also makes any surge worse. The fix is a self-acting air valve at every high point. The small-orifice air-release valve bleeds the slow trickle of air that gathers while the main runs; the large-orifice air/vacuum valve gulps out big volumes during filling and lets air back IN when the main is drained or bursts, so atmospheric pressure cannot crush the pipe. A combination valve does both."
          },
          {
            "type": "svg",
            "title": "Air valve at a high point on a GWCL main",
            "caption": "Air rises to summits and forms a pocket that throttles flow (an air-lock) and worsens surge. A combination air valve bleeds small pockets under pressure, expels large volumes on filling, and admits air on draining so a vacuum cannot collapse the main.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"valves-3-21-valves-water2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><marker id=\"valves-3-21-valves-air\" markerWidth=\"10\" markerHeight=\"10\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#0E6E6B\"/></marker><marker id=\"valves-3-21-valves-flow2\" markerWidth=\"10\" markerHeight=\"10\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#FFFFFF\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">AIR VALVE AT A HIGH POINT: let the air out, and back in</text><path d=\"M40,250 C200,250 300,150 380,150 C460,150 560,250 720,250 L720,300 C560,300 460,210 380,210 C300,210 200,300 40,300 Z\" fill=\"url(#valves-3-21-valves-water2)\" stroke=\"#0E4F73\"/><path d=\"M300,168 C330,150 430,150 460,168 C430,178 330,178 300,168 Z\" fill=\"#FFFFFF\" stroke=\"#9FB3C8\"/><text x=\"330\" y=\"165\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">trapped AIR pocket</text><text x=\"300\" y=\"196\" font-size=\"11\" fill=\"#C0392B\">throttles flow = air-lock</text><line x1=\"120\" y1=\"275\" x2=\"230\" y2=\"275\" stroke=\"#FFFFFF\" stroke-width=\"3\" marker-end=\"url(#valves-3-21-valves-flow2)\"/><line x1=\"520\" y1=\"275\" x2=\"630\" y2=\"275\" stroke=\"#FFFFFF\" stroke-width=\"3\" marker-end=\"url(#valves-3-21-valves-flow2)\"/><text x=\"540\" y=\"268\" font-size=\"11\" fill=\"#EAF4FB\">flow continues</text><g><rect x=\"366\" y=\"96\" width=\"28\" height=\"40\" rx=\"4\" fill=\"#0E6E6B\"/><rect x=\"372\" y=\"70\" width=\"16\" height=\"30\" rx=\"3\" fill=\"#0E6E6B\"/><circle cx=\"380\" cy=\"112\" r=\"6\" fill=\"#FFFFFF\"/><text x=\"402\" y=\"96\" font-size=\"13\" font-weight=\"700\" fill=\"#0E6E6B\">COMBINATION AIR VALVE</text><text x=\"402\" y=\"114\" font-size=\"11\" fill=\"#1B3A5C\">at the summit</text></g><line x1=\"380\" y1=\"66\" x2=\"380\" y2=\"40\" stroke=\"#0E6E6B\" stroke-width=\"2.5\" marker-end=\"url(#valves-3-21-valves-air)\"/><text x=\"300\" y=\"36\" font-size=\"12\" fill=\"#2C7A4B\">OUT: bleed / expel air</text><line x1=\"420\" y1=\"40\" x2=\"420\" y2=\"66\" stroke=\"#2980B9\" stroke-width=\"2.5\" marker-end=\"url(#valves-3-21-valves-air)\"/><text x=\"428\" y=\"36\" font-size=\"12\" fill=\"#2980B9\">IN: admit air on draining</text><text x=\"56\" y=\"326\" font-size=\"11\" fill=\"#1B3A5C\">Small orifice = trickle under pressure. Large orifice = big volumes on fill/drain, and stops a vacuum collapsing the pipe.</text>"
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "GWCL procedure: installing an in-line valve on an existing main",
              "orientation": "vertical",
              "steps": [
                {
                  "label": "Confirm materials & specs",
                  "sub": "uPVC / HDPE / DI; check the valve spec matches"
                },
                {
                  "label": "Identify position; ISOLATE",
                  "sub": "close nearest isolation valve(s) up & downstream"
                },
                {
                  "label": "Drain the section",
                  "sub": "open the nearest wash-out to empty the main"
                },
                {
                  "label": "Expose, measure, mark, cut",
                  "sub": "dig to the main and cut out the insert length"
                },
                {
                  "label": "Make a fixed end",
                  "sub": "HDPE/DI >= 125 mm: weld stub end + backing ring/flange"
                },
                {
                  "label": "Slide flange adaptor / maxi-fit",
                  "sub": "coupling with internal ring; align valve between flanges"
                },
                {
                  "label": "Gaskets in; bolt to torque",
                  "sub": "insert gaskets, tighten bolts to required torque"
                },
                {
                  "label": "Dewater; LOW-pressure test",
                  "sub": "check for leaks, then raise pressure gradually"
                },
                {
                  "label": "Open 100% & flush clean",
                  "sub": "fully open the valve to flush the section"
                },
                {
                  "label": "THRUST BLOCKS; cure; backfill",
                  "sub": "cast concrete to hold the valve; cure before compacting"
                },
                {
                  "label": "Protect",
                  "sub": "guard pipe + cover, or a valve chamber; keep accessible"
                }
              ],
              "caption": "Straight from the SOP. Non-negotiables: isolate before you cut, thrust blocks must CURE before backfill, and commission at low pressure first."
            }
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario 1: a discoloured-water complaint on a low-lying street",
            "text": "Residents on a low cul-de-sac report brown water every morning. First principles: sediment settles at LOW points, and the SOP puts a washout/scour valve exactly there. Locate the scour chamber (accessible and marked, per SOP); confirm it is the metal-to-metal-seated valve appropriate for a normally-closed, grit-exposed duty; warn downstream and arrange a safe discharge point. Open the scour SLOWLY (never slam it, water hammer) to flush settled sediment to waste until it runs clear, then close it slowly. Record that the valve was exercised and left CLOSED. The lesson: had this scour never been exercised it would likely have seized, so add it to the periodic exercising schedule."
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario 2: isolating a burst on a DN500 transmission main",
            "text": "A DN500 (>= 400 mm, butterfly territory) main bursts at night. Because the SOP places isolation valves at junctions and every 1 km, identify the nearest isolation valve each side. Every one closes CLOCKWISE, the single GWCL convention, so there is no guessing direction in the dark. Close them SLOWLY: a long main has real momentum, and a fast closure would add a water-hammer surge on top of the burst. As the section drains, the air/vacuum valves at the high points admit air so the emptying main is not collapsed by vacuum; open a washout at the low point to drain faster. With the section dead, repair the pipe. On recharging, refill SLOWLY so air valves expel the air ahead of the water, then bring pressure up gradually before returning to service. Record every valve operated and its final position."
          },
          {
            "type": "exercise",
            "prompt": "A junior asks: 'A valve has no motor, so how can it reduce the flow, and why close it SLOWLY?' Answer in first-principles terms and connect it to the GWCL closing rule.",
            "answer": "A valve adds no energy; it can only OBSTRUCT. By shrinking the opening it forces the water to accelerate through a smaller gap and tumble into turbulence, throwing the pipe's existing energy away; downstream pressure falls and flow drops. Full close, zero flow. 'Close slowly' is about MOMENTUM: flowing water is a moving mass. Kill that velocity suddenly and its momentum becomes a pressure shock, water hammer, whose size grows with how fast you stop the flow (Joukowsky: pressure rise = density x wave speed x velocity change). A slow close lets the water decelerate gently; a slam can crack pipe, fitting or joint. That is why the SOP standardises operation, all isolation valves clockwise-to-close, turned steadily."
          }
        ],
        "sources": [
          {
            "title": "AWWA Manual M44 — Distribution Valves: Selection, Installation, Field Testing, and Maintenance (3rd ed., 2016)",
            "author": "American Water Works Association",
            "note": "Basis for gate vs butterfly selection, seat-type by duty, and storage/handling of valves."
          },
          {
            "title": "AWWA Manual M51 — Air Valves: Air-Release, Air/Vacuum, and Combination (2nd ed.)",
            "author": "American Water Works Association",
            "note": "The three air-valve types, locating them at high points, and water-hammer effects (AWWA C512)."
          },
          {
            "title": "AWWA Manual M17 — Fire Hydrants: Installation, Field Testing, and Maintenance (5th ed.)",
            "author": "American Water Works Association",
            "note": "Dry/wet-barrel hydrants, flow testing, accessibility, marking and records (AWWA C502/C503)."
          },
          {
            "title": "Joukowsky water-hammer relation (dP = rho x a x dV)",
            "author": "Nikolai Joukowsky (classical hydraulics)",
            "note": "Quantifies the surge from a sudden velocity change; the physics behind 'close slowly'."
          },
          {
            "title": "FAVAD / N1 pressure-leakage relationship (IWA Water Loss literature)",
            "author": "IWA Publishing",
            "note": "Leakage and burst frequency rise with pressure (N1 ~0.5 to 1.5); rationale for valve-based pressure management."
          }
        ]
      },
      {
        "tier": 4,
        "title": "Connections & Mastery",
        "minutes": 10,
        "buildsOn": "Deep Dive",
        "recap": "You now see a valve as a pure obstruction, a throttle that subtracts energy and never adds it, with body chosen by diameter (gate under 400 mm, butterfly at/above), seat chosen by duty (resilient for frequent, metal for normally-shut scour/DMA), air valves breathing at high points, washouts flushing at low points, and water hammer tamed by closing slowly.",
        "teaser": "Valves are the joints that connect every other operation in the SOP. Here we wire valves into Bursts, Pipe Laying, Pressure Testing, Disinfection, Flushing, Metering and New Service Connections, hand you a pocket cheat-sheet, then test mastery.",
        "blocks": [
          {
            "type": "lead",
            "text": "Almost nothing else in the distribution SOP can happen without operating a valve first. Trace the connections and the whole manual snaps together around the valve."
          },
          {
            "type": "points",
            "title": "How valves wire into every other SOP section",
            "items": [
              "BURSTS & LEAKS — the isolation valves at junctions and every 1 km are how you kill a burst section; close them SLOWLY. Air/vacuum valves then admit air so the draining main is not crushed; lower pressure means fewer future bursts.",
              "PIPE LAYING — new mains are designed WITH isolation, air and washout valves at the right spots, each on a cured thrust block and in an accessible chamber.",
              "PRESSURE TESTING — you cannot test a length without valves to bound it; isolate, fill, raise pressure GRADUALLY from low, hold, inspect joints, then accept.",
              "DISINFECTION — valves confine the chlorinated slug to the new main and stop super-chlorinated water entering the live network.",
              "FLUSHING — flushing IS valve operation: open hydrants and scour/washout valves at low points to drive a scouring velocity, then close slowly.",
              "METERING & DMAs — a District Metered Area is defined by its boundary isolation valves (metal-seated, normally shut); pair with a pressure-control valve to watch leakage fall.",
              "NEW SERVICE CONNECTIONS — every consumer tapping needs its own isolation/stop valve so one property can be shut off without disturbing the street; resilient-seated."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "hierarchy",
              "title": "The valve sits at the centre of the SOP",
              "root": {
                "label": "VALVE OPERATION"
              },
              "children": [
                {
                  "label": "Bursts",
                  "sub": "isolate the failed section"
                },
                {
                  "label": "Pipe Laying",
                  "sub": "site isolation/air/washout valves"
                },
                {
                  "label": "Pressure Testing",
                  "sub": "bound the length; raise gradually"
                },
                {
                  "label": "Disinfection",
                  "sub": "confine the chlorinated slug"
                },
                {
                  "label": "Flushing",
                  "sub": "open hydrants + scour to waste"
                },
                {
                  "label": "Metering / DMA",
                  "sub": "boundary valves + pressure control"
                },
                {
                  "label": "Connections",
                  "sub": "per-property stop valve"
                }
              ],
              "caption": "Every spoke begins by turning a valve, which is why mastering valves unlocks the rest of the SOP."
            }
          },
          {
            "type": "steps",
            "title": "Pocket cheat-sheet: valves the GWCL way",
            "items": [
              "SIZE picks the body: gate/sluice below 400 mm; butterfly at 400 mm and above.",
              "DUTY picks the seat: resilient if opened often; metal-to-metal for normally-shut scour & DMA isolation.",
              "DIRECTION is one rule: ALL isolation valves CLOCKWISE to close, anti-clockwise to open.",
              "PLACE them right: isolation at junctions & every 1 km; air valves at HIGH points; washouts at LOW points; hydrants accessible.",
              "CLOSE SLOWLY, always: fast closure = water hammer. Open 100% to flush a new section.",
              "STORE & FIT right: factory packaging, OPEN, out of sunlight; cast THRUST BLOCKS and CURE before backfill; commission from LOW pressure up.",
              "EXERCISE or lose it: cycle valves periodically, RECORD the position, keep chambers accessible, flow-test hydrants. An un-exercised valve SEIZES."
            ]
          },
          {
            "type": "callout",
            "label": "Connection insight",
            "text": "Lower pressure means fewer bursts and less background leakage (IWA FAVAD/N1: leakage rises with pressure, exponent ~0.5 to 1.5). So the same valves you use to ISOLATE a burst can, held part-open as pressure-control valves at a DMA boundary, PREVENT the next burst. The valve is both the emergency tool and the long-term cure."
          },
          {
            "type": "exercise",
            "prompt": "A crew must commission a newly laid DN300 main: isolate, pressure-test, disinfect, then flush and return to service. List, in order, the valve actions and name the ONE habit that protects the main at every closing step.",
            "answer": "1) ISOLATE: close the nearest isolation valves each side (clockwise) to bound the DN300 (a gate, since < 400 mm). 2) PRESSURE TEST: fill via a controlled opening, expel air through the air valves, then raise pressure GRADUALLY from low, hold and inspect joints. 3) DISINFECT: with the section still isolated, introduce the chlorinated water, hold the contact time, boundary valves shut so it cannot enter the live network. 4) FLUSH: open a hydrant and/or the washout at the low point to drive a scouring velocity and carry disinfectant and debris to waste until clear; open the new valve 100% to flush it clean. 5) RETURN: close the washout, re-open the isolation valves slowly. The one protective habit at every CLOSE: do it SLOWLY, to avoid water hammer."
          },
          {
            "type": "exercise",
            "prompt": "During a night burst on a DN450 main, a new operator finds the isolation valve stiff and reaches for a long cheater bar to force it shut fast. Give the TWO things wrong with this and the correct actions, citing first principles.",
            "answer": "Wrong 1, FORCING FAST: slamming a valve on a long main with moving water creates a water-hammer surge (Joukowsky: spike grows with closure speed) that can split the pipe or a joint, turning one burst into two. Correct: close STEADILY and SLOWLY. Wrong 2, the STIFFNESS itself signals a valve not being exercised and part-seized; over-torquing with a cheater bar can shear the stem or jam it half-shut. Correct: work it gently, and afterwards FLAG it, the SOP requires periodic exercising, recording position and keeping the chamber accessible. (Bonus: a DN450 = butterfly, turned clockwise-to-close per the single GWCL convention.)"
          },
          {
            "type": "callout",
            "label": "Mastery check",
            "text": "You have mastered this section when you can stand at any GWCL chamber and instantly answer five questions: WHICH body and WHY (the 400 mm rule), WHICH seat and WHY (its duty cycle), WHICH WAY it turns (clockwise to close, every time), WHY it must be exercised and recorded (or it seizes), and WHAT happens if you close it too fast (water hammer, surge growing with closure speed). If a junior can ask 'why' five times and you never run out of first-principles answers, you own Valves & Fire Hydrants."
          }
        ],
        "sources": []
      }
    ]
  },
  {
    "id": "metering",
    "name": "Water Meter Installation",
    "summary": "Measuring consumption accurately and fairly across meter sizes and types.",
    "cards": [
      {
        "q": "Why must the meter diameter be SMALLER than the pipeline it serves (per GWCL Table 6-1)?",
        "a": "A meter sized one or two steps below the pipe (e.g. a DN15 meter on a 19mm/3/4\" service, DN80 on a 100mm/4\" main) keeps velocity in the meter's accurate range and guarantees the bore runs full. An oversized meter sees low velocity, the rotor stalls at low flows, and small leaks/trickle draws pass unrecorded — directly causing revenue loss."
      },
      {
        "q": "What is a 'wetted perimeter of 1' and why does GWCL insist on it before any meter is installed?",
        "a": "It means the full inner circumference of the meter bore is in contact with water — the pipe runs 100% full with no trapped air. Mechanical meters over-read on entrained air (air spins the rotor faster than the equivalent water volume) and electromagnetic sensors lose their signal if electrodes are not submerged. A full bore is the precondition for a fair, accurate reading."
      },
      {
        "q": "Which way must the arrow on the meter body point, and what happens if it is reversed?",
        "a": "The arrow must align with the direction of water flow. Reversed, a mechanical meter either does not register, under-registers, or can be damaged; an electromagnetic meter will read negative or zero. Flow direction is checked at install AND re-verified by running water through the meter at the end."
      },
      {
        "q": "Why is a strainer mandatory upstream of every meter, and where exactly does it sit?",
        "a": "Debris (sand, scale, swarf, jointing offcuts) jams the rotor of a mechanical meter and abrades electromagnetic electrodes. The strainer is installed UPSTREAM (before) the meter so it catches debris before it reaches the measuring element. In the DN50+ mechanical sequence it goes: sluice valve, then strainer, then the 5D spacer, then the meter."
      },
      {
        "q": "Why must a meter NOT be coupled directly to a stopcock or safety valve?",
        "a": "The turbulence and asymmetric jet created by a partially-open valve distorts the velocity profile entering the meter, causing inaccurate measurement. GWCL therefore inserts straight pipe between the valve and the meter — for small meters a uPVC piece at least 5x the pipe diameter, for larger meters the 5D upstream spacer."
      },
      {
        "q": "What is the GWCL minimum mounting height for a below-DN50 meter and why?",
        "a": "At least 100mm above ground level. This keeps the meter from being buried by soil, silt, or backfill, so the register stays readable and the body stays accessible for testing and replacement."
      },
      {
        "q": "On a small (below-DN50) installation, what does the swan neck do and how is it arranged?",
        "a": "The swan neck is divided into two equal halves: the lower half connects to the safety valve (down) and the upper half to the stopcock (up). It raises the meter assembly above ground to the required height and provides a rigid, serviceable U-shaped riser for the meter set."
      },
      {
        "q": "Before installing a small meter, why is the stopcock opened then locked?",
        "a": "The stopcock is opened to FLUSH the freshly cut and jointed pipeline — clearing swarf, glue, tape and grit that would otherwise lodge in the meter. It is then locked (closed) so the meter can be fitted dry, before final commissioning flow is run through it."
      },
      {
        "q": "In the DN50+ mechanical sequence, what do the 5D and 3D spacers achieve?",
        "a": "They provide the straight, undisturbed pipe run the meter needs: a 5D spacer (5 x diameter, spool/flange) upstream conditions the flow into a clean velocity profile, and a 3D spacer (3 x diameter, double-flange) downstream prevents downstream fittings from disturbing the metered flow. Together they bracket the meter in straight pipe."
      },
      {
        "q": "For an electromagnetic meter, why is a vertical or inclined pipe with upward flow the preferred orientation?",
        "a": "A vertical/inclined run with rising flow keeps the sensor permanently full (no air pocket at the top), self-drains sediment, and minimises wear and deposits over the electrodes. The three conditions to AVOID are: air in the pipe, installation at the highest point of the system, and installation in a vertical pipe with a free (open) outlet — all of which can leave the sensor partly empty."
      },
      {
        "q": "Why must an electromagnetic sensor NOT be mounted with the electrodes at top and bottom (12 o'clock / 6 o'clock)?",
        "a": "At the top, air bubbles collect over the electrode; at the bottom, mud, sludge and sand deposit and cover it. Either way an electrode loses contact with clean flowing water and the measurement is corrupted. The electrodes must sit in the horizontal plane (3 and 9 o'clock)."
      },
      {
        "q": "Why is grounding/bonding essential on an electromagnetic meter, and how is it done for plastic vs metal pipe?",
        "a": "Grounding drains stray electrical noise and lightning surges away from the measuring area so the tiny flow signal stays clean. On METAL pipe the pre-mounted bonding straps connect to both flanges with 6mm (1/4\") screws. On PLASTIC or lined pipe (no conductive path) optional grounding rings are fitted at both ends. A metal/plastic mix uses straps on the metal side and rings on the plastic side."
      },
      {
        "q": "What are the gasket rules for an electromagnetic meter installation?",
        "a": "Use only flat rubber gaskets, 1–6mm thick depending on the flange gap; the gasket inner diameter must be LARGER than the meter bore (so it never protrudes into the flow and disturbs it); and the material must be compatible with the process fluid. Bolts must be well lubricated and tightened evenly — over-tightening can crack the meter or piping."
      },
      {
        "q": "What is the final commissioning step common to ALL three GWCL meter installation types?",
        "a": "Run water through the meter to verify it is functioning properly — confirming the bore is full, there are no leaks at the joints, flow direction is correct, and the register is advancing. No installation is complete until this live check passes."
      }
    ],
    "digests": [
      {
        "tier": 1,
        "title": "The Gist",
        "minutes": 2,
        "buildsOn": "",
        "recap": "",
        "teaser": "A water meter is the cash register of the network — install it wrong and GWCL bills wrong, every single day.",
        "blocks": [
          {
            "type": "lead",
            "text": "A water meter only tells the truth when it is fed a full, clean, straight, correctly-directed stream of water — everything in the GWCL installation procedure exists to guarantee those four conditions."
          },
          {
            "type": "points",
            "title": "What to hold onto",
            "items": [
              "The meter is a revenue instrument: a meter that under-reads is silent lost income, and one that over-reads is an unfair bill — both erode trust, so accuracy is the whole job.",
              "Size DOWN from the pipe: GWCL Table 6-1 always pairs a meter one or two steps smaller than the service line (3/4\" pipe → 15mm meter; 4\" pipe → 80mm meter) to keep velocity in the accurate band.",
              "Four golden conditions: bore runs FULL (wetted perimeter of 1), water is CLEAN (strainer upstream), flow is STRAIGHT into the meter (spacers / 5x-diameter pipe, never bolted onto a valve), and the ARROW points with the flow.",
              "Three install families: small mechanical (below DN50, swan-neck and stopcock set 100mm above ground), large mechanical (DN50+, sluice valve–strainer–5D–meter–3D train), and electromagnetic (DN50+, full sensor, correct electrode clocking, proper grounding).",
              "Always certify before, always flush during, always run water and verify at the end — no GWCL meter is 'installed' until the live functional check passes."
            ]
          }
        ],
        "sources": []
      },
      {
        "tier": 2,
        "title": "Core Mechanics",
        "minutes": 9,
        "buildsOn": "The Gist",
        "recap": "You know the meter is GWCL's cash register and that accuracy depends on four conditions — a full bore, clean water, a straight approach, and correct flow direction.",
        "teaser": "Now walk the actual install: the exact order of fittings, why each one is there, and how a small mechanical set, a large mechanical train, and an electromagnetic sensor each protect those four conditions.",
        "blocks": [
          {
            "type": "p",
            "text": "Think of the meter as a fair witness in a court case. A witness only gives reliable testimony under the right conditions — calm, undistracted, with a clear view. A meter is the same: it only counts honestly when the water arrives full-bore, debris-free, flowing straight, and in the direction the meter expects. Every fitting in the GWCL sequence is there to create one of those conditions. Read each install not as a parts list but as a chain of guarantees."
          },
          {
            "type": "h",
            "text": "First principle: a meter measures velocity, so it lives or dies by the flow profile"
          },
          {
            "type": "p",
            "text": "A mechanical meter counts the spins of a rotor pushed by moving water; an electromagnetic meter measures the voltage a moving conductor (water) induces across a magnetic field. Both are really velocity sensors that multiply velocity by bore area to get volume. That means anything which distorts the velocity profile — a half-open valve throwing a jet to one side, an elbow swirling the flow, an air pocket, debris fouling the rotor — distorts the count. This single idea explains the strainer, the spacers, the 'no valve coupling', the full-bore rule, and the electrode clocking all at once."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "GWCL large mechanical meter train (DN50 and above)",
              "caption": "Each element conditions or protects the flow before it reaches the measuring element; the 3D spacer shields it afterward.",
              "steps": [
                {
                  "label": "Swan neck (in)",
                  "sub": "couples service pipe up to the meter set with the right coupling"
                },
                {
                  "label": "Sluice valve",
                  "sub": "isolation for service & testing"
                },
                {
                  "label": "Strainer",
                  "sub": "catches sand, scale, swarf BEFORE the meter"
                },
                {
                  "label": "5D spacer (S/F)",
                  "sub": "5x diameter straight run conditions the velocity profile"
                },
                {
                  "label": "METER (arrow with flow)",
                  "sub": "coupled to the 5D plain end with a maxifit adapter"
                },
                {
                  "label": "3D spacer (D/F)",
                  "sub": "3x diameter straight run protects the metered flow"
                },
                {
                  "label": "Sluice / non-return valve",
                  "sub": "downstream isolation, prevents backflow"
                },
                {
                  "label": "Swan neck (out) + commission",
                  "sub": "run water through and verify it functions"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Install family 1 — Small mechanical meter (below DN50)"
          },
          {
            "type": "steps",
            "title": "GWCL procedure, in order, with the 'why'",
            "items": [
              "Certify the meter first and gather every fitting (swan neck, HDPE/PVC pipe, stopcock, valve & faucet sockets, safety valve + protective kit, HDPE male adapter, thread tape, pipe glue) — a half-stocked job tempts shortcuts that cost accuracy.",
              "Thread faucet sockets onto both ends of the meter, valve sockets onto both ends of the stopcock, and a valve socket + HDPE male adapter onto the safety valve — these are the unions that let the set come apart for testing.",
              "Expose, clean and cut the service line; couple the HDPE service pipe to the safety valve via its male adapter — this is the network-side tie-in.",
              "Split the swan neck into two equal halves: lower half to the safety valve (down), upper half to the stopcock (up) — this is the U-riser that lifts the meter to a readable, serviceable height.",
              "Fit a piece of uPVC pipe at least 5x the pipe diameter between the stopcock and the meter — this is the straight run that kills valve turbulence so the meter sees a clean profile. NEVER bolt the meter straight onto the stopcock.",
              "Open the stopcock to FLUSH the line (clear glue, tape, grit), then LOCK it and install the meter with the arrow pointing the correct way; fit the other swan-neck arm to the meter.",
              "Mount the whole set at least 100mm above ground so it is never buried; cover the safety valve with its protective kit and backfill.",
              "Run water through the meter to verify it functions — the commissioning check that ends every GWCL install."
            ]
          },
          {
            "type": "svg",
            "title": "Small mechanical meter set — the four guarantees in one picture",
            "caption": "Swan-neck riser lifts the meter 100mm+ above ground; a 5x-diameter straight uPVC run sits between the stopcock and the meter; the arrow points with the flow; the bore runs full.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"metering-2-6-metering-water\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><marker id=\"metering-2-6-metering-flow\" markerWidth=\"10\" markerHeight=\"10\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#0F5C8A\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Below-DN50 meter set: a U-riser that guarantees full, clean, straight, directed flow</text><rect x=\"24\" y=\"250\" width=\"712\" height=\"14\" fill=\"#E0E6ED\"/><text x=\"30\" y=\"246\" font-size=\"11\" fill=\"#9AA3AE\">ground level</text><line x1=\"150\" y1=\"250\" x2=\"150\" y2=\"150\" stroke=\"url(#metering-2-6-metering-water)\" stroke-width=\"16\"/><line x1=\"150\" y1=\"150\" x2=\"300\" y2=\"150\" stroke=\"url(#metering-2-6-metering-water)\" stroke-width=\"16\"/><text x=\"118\" y=\"270\" font-size=\"12\" fill=\"#1B3A5C\">safety valve</text><rect x=\"135\" y=\"262\" width=\"30\" height=\"30\" rx=\"3\" fill=\"#2C7A4B\"/><text x=\"110\" y=\"306\" font-size=\"11\" fill=\"#2C7A4B\">protective kit + backfill</text><circle cx=\"300\" cy=\"150\" r=\"14\" fill=\"#0E6E6B\"/><text x=\"276\" y=\"130\" font-size=\"12\" fill=\"#0E6E6B\">stopcock</text><line x1=\"314\" y1=\"150\" x2=\"470\" y2=\"150\" stroke=\"url(#metering-2-6-metering-water)\" stroke-width=\"16\" marker-end=\"url(#metering-2-6-metering-flow)\"/><text x=\"320\" y=\"138\" font-size=\"12\" font-weight=\"700\" fill=\"#C0392B\">uPVC straight run ≥ 5 x diameter</text><rect x=\"474\" y=\"134\" width=\"70\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><text x=\"486\" y=\"155\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">METER</text><path d=\"M500,150 l16,0\" stroke=\"#C0392B\" stroke-width=\"3\" marker-end=\"url(#metering-2-6-metering-flow)\"/><text x=\"474\" y=\"128\" font-size=\"11\" fill=\"#C0392B\">arrow with flow</text><line x1=\"544\" y1=\"150\" x2=\"620\" y2=\"150\" stroke=\"url(#metering-2-6-metering-water)\" stroke-width=\"16\"/><line x1=\"620\" y1=\"150\" x2=\"620\" y2=\"250\" stroke=\"url(#metering-2-6-metering-water)\" stroke-width=\"16\"/><text x=\"560\" y=\"138\" font-size=\"12\" fill=\"#1B3A5C\">swan-neck (out)</text><line x1=\"474\" y1=\"196\" x2=\"474\" y2=\"250\" stroke=\"#9AA3AE\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"544\" y1=\"196\" x2=\"544\" y2=\"250\" stroke=\"#9AA3AE\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"474\" y1=\"230\" x2=\"544\" y2=\"230\" stroke=\"#1B3A5C\" stroke-width=\"1\" marker-end=\"url(#metering-2-6-metering-flow)\" marker-start=\"url(#metering-2-6-metering-flow)\"/><text x=\"430\" y=\"224\" font-size=\"11\" fill=\"#1B3A5C\">≥ 100mm above ground</text><text x=\"150\" y=\"110\" font-size=\"11\" fill=\"#1A7FAA\">full bore = wetted perimeter of 1</text>"
          },
          {
            "type": "h",
            "text": "Install family 2 — Electromagnetic meter (DN50 and above)"
          },
          {
            "type": "points",
            "title": "What changes when there is no rotor",
            "items": [
              "Location: place the sensor where no magnetic field is present and where the pipe stays completely full — ideally a vertical/inclined run with rising flow.",
              "Avoid the three killers: air in the pipe, the highest point of the system, and a vertical pipe with a free (open) outlet — all can leave the sensor partly empty.",
              "Clock the electrodes to 3 and 9 o'clock (horizontal plane): never top/bottom, where bubbles collect over one electrode and sludge buries the other.",
              "Honour the straight inlet/outlet lengths (in multiples of sensor diameter Di) just like the 5D/3D spacers do for mechanical meters.",
              "Gaskets: flat rubber only, 1–6mm thick, inner diameter LARGER than the bore, material compatible with the water; lubricate bolts and tighten evenly to avoid cracking the meter.",
              "Grounding: metal pipe uses the pre-mounted bonding straps (6mm screws to both flanges); plastic/lined pipe uses grounding rings at both ends; a mix uses both."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Three GWCL install families at a glance",
              "caption": "Same four guarantees — full bore, clean water, straight approach, correct direction — delivered by different hardware.",
              "columns": [
                {
                  "head": "Small mechanical (<DN50)",
                  "items": [
                    "Swan-neck riser + stopcock",
                    "Strainer upstream",
                    "5x-diameter uPVC straight run",
                    "100mm above ground",
                    "Flush, then commission"
                  ]
                },
                {
                  "head": "Large mechanical (DN50+)",
                  "items": [
                    "Sluice valve + strainer",
                    "5D spacer in, 3D spacer out",
                    "Maxifit adapter to meter",
                    "Non-return valve downstream",
                    "Run water & verify"
                  ]
                },
                {
                  "head": "Electromagnetic (DN50+)",
                  "items": [
                    "Sensor full, no magnetic field",
                    "Vertical/inclined, rising flow",
                    "Electrodes at 3 & 9 o'clock",
                    "Flat rubber gaskets, ID > bore",
                    "Grounding straps / rings"
                  ]
                }
              ]
            }
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "Every fitting in every GWCL meter install is solving the same problem in disguise: keep the water FULL, CLEAN, STRAIGHT, and DIRECTED past the measuring element. Strainer = clean. Spacers and the 5x-diameter rule = straight. Wetted-perimeter-of-1, full sensor, vertical rising flow = full. The body arrow and electrode clocking = directed. Name which guarantee a part serves and you will never install it in the wrong place."
          },
          {
            "type": "example",
            "title": "GWCL field scenario — a 4-inch commercial connection reading low",
            "text": "A 100mm (4\") service feeds a hotel and the bill looks too small. Check Table 6-1: a 4\" pipe should carry an 80mm meter — if someone fitted a 100mm meter to 'match the pipe', velocity in the oversized bore falls below the accurate band and low overnight draws go uncounted. Confirm the strainer is clear (a half-blocked strainer starves the meter), confirm the 5D spacer is present (a meter bolted near the sluice valve sees a distorted jet and under-reads), and confirm the body arrow matches flow. Re-size to 80mm, restore the 5D/3D spacers, flush, and run water to verify — the register should now climb in step with real consumption."
          },
          {
            "type": "exercise",
            "prompt": "An installer mounts a DN50 electromagnetic meter in a horizontal pipe at the highest point of a building's plumbing, with the electrodes at the 12 and 6 o'clock positions. List three independent reasons this install will give bad readings.",
            "answer": "(1) The highest point collects air, so the sensor is not completely full — the signal drops out whenever the bore is not 100% wetted. (2) Electrodes at 12 o'clock sit under any trapped air bubble and at 6 o'clock under settling mud/sand, so at least one electrode loses clean contact with flowing water; they should be at 3 and 9 o'clock. (3) A horizontal run at the system high point neither self-fills nor self-drains, whereas GWCL recommends a vertical/inclined pipe with rising flow to keep the sensor full and clear of deposits. Any improper grounding would add a fourth: stray electrical noise corrupting the flow signal."
          }
        ],
        "sources": []
      },
      {
        "tier": 3,
        "title": "Deep Dive",
        "minutes": 20,
        "buildsOn": "Core Mechanics",
        "recap": "You can already stage a GWCL meter set in the right order — strainer upstream, arrow with the flow, faucet sockets, swan neck, stopcock, and a meter sized one step below the pipe. Now we go beneath the dial to the physics that decides whether the number on the register is the truth or a lie.",
        "teaser": "Why does a meter need '5 times the diameter' of straight pipe in front of it? Why must the bore run completely full? And why will a mechanical meter and an electromagnetic meter, fed the same flow, disagree at 3 a.m.? Answer these and you stop installing meters and start installing measurements.",
        "blocks": [
          {
            "type": "lead",
            "text": "A water meter does not measure water — it measures an assumption about how water is moving, and your installation is what makes that assumption true."
          },
          {
            "type": "p",
            "text": "Every meter GWCL installs is calibrated and certified on a test bench where the water arrives in a perfect state: completely filling the bore, moving in smooth parallel layers, and carrying no swirl. The register is engraved to convert that ideal flow into litres. The meter has no way of knowing whether the water reaching it in the field is equally well-behaved. If you deliver disturbed, swirling, or half-empty flow to a meter that was calibrated on clean flow, the register keeps counting — confidently, precisely, and wrong. This is the single most important idea in metering: accuracy is not a property of the meter, it is a property of the meter plus the pipe you bolt it into."
          },
          {
            "type": "h",
            "text": "First principles: what the dial is really counting"
          },
          {
            "type": "p",
            "text": "Volume is flow velocity multiplied by the cross-sectional area of the pipe, integrated over time: V = ∫ (v × A) dt. A mechanical meter cannot see velocity directly, so it uses a proxy — a turbine, piston, or nutating disc that spins or rocks at a rate proportional to the speed of the water passing it. An electromagnetic meter uses a different proxy: Faraday's law, where moving water (a conductor) crossing a magnetic field generates a voltage proportional to its average velocity, E = k × B × v × D. Both proxies share one fatal dependency — they assume the velocity they sample fairly represents the velocity across the whole bore. The entire craft of meter installation is the work of forcing the real velocity profile to match the profile the calibration assumed."
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "Calibration happens once, in a lab, on ideal flow. Installation happens every time, in the field, and is the only chance you get to recreate those ideal conditions. A perfect meter in a bad install reads worse than a mediocre meter in a perfect one."
          },
          {
            "type": "h",
            "text": "The analogy: the meter is a referee watching only the centre line"
          },
          {
            "type": "p",
            "text": "Imagine a football referee who is only allowed to watch a single stripe down the centre of the pitch and must judge the whole match from it. If the players move in a calm, even spread across the field, that centre stripe is a fair sample — the referee's call is sound. But suppose a bend in the pitch (an elbow, a tee, a half-open valve just upstream) crowds all the fast action to one touchline and leaves the other side empty. Now the centre stripe sees an unrepresentative game, and every call is biased. Straight pipe upstream of the meter is the empty buffer of pitch the referee needs so the players spread out evenly again before reaching the stripe. The strainer is the steward who stops debris from running onto the field and tripping the players. And a half-full bore is a referee trying to officiate a match where half the pitch is underwater — there is simply no fair call to be made."
          },
          {
            "type": "svg",
            "title": "Why straight pipe matters: the velocity profile heals",
            "caption": "An elbow throws the fast core of the flow to the outside of the bend (a distorted, asymmetric profile). Over a run of straight pipe — GWCL's '5 times diameter' minimum — the profile relaxes back to the symmetric, fully-developed shape the meter was calibrated on.",
            "viewBox": "0 0 760 340",
            "body": "<defs><linearGradient id=\"metering-3-7-metering-water1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-family=\"Georgia,serif\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">The velocity profile heals over straight pipe</text><path d=\"M60 70 h120 v60 h-60 v90 h300\" fill=\"none\" stroke=\"#9AA3AE\" stroke-width=\"2\"/><rect x=\"60\" y=\"70\" width=\"120\" height=\"60\" fill=\"url(#metering-3-7-metering-water1)\" opacity=\"0.18\"/><rect x=\"120\" y=\"130\" width=\"60\" height=\"90\" fill=\"url(#metering-3-7-metering-water1)\" opacity=\"0.18\"/><rect x=\"180\" y=\"190\" width=\"300\" height=\"36\" fill=\"url(#metering-3-7-metering-water1)\" opacity=\"0.22\"/><text x=\"95\" y=\"60\" font-size=\"12\" fill=\"#1B3A5C\">elbow</text><path d=\"M150 138 q10 0 10 10\" fill=\"none\" stroke=\"#C0392B\" stroke-width=\"2\"/><g><text x=\"210\" y=\"250\" font-size=\"12\" font-weight=\"700\" fill=\"#C0392B\">distorted profile</text><line x1=\"200\" y1=\"208\" x2=\"232\" y2=\"208\" stroke=\"#C0392B\" stroke-width=\"3\" marker-end=\"url(#metering-3-7-metering-arrowR)\"/><line x1=\"200\" y1=\"216\" x2=\"222\" y2=\"216\" stroke=\"#C0392B\" stroke-width=\"3\"/><line x1=\"200\" y1=\"224\" x2=\"210\" y2=\"224\" stroke=\"#C0392B\" stroke-width=\"3\"/></g><g><text x=\"360\" y=\"178\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">healed profile</text><line x1=\"360\" y1=\"196\" x2=\"376\" y2=\"196\" stroke=\"#2C7A4B\" stroke-width=\"3\"/><line x1=\"360\" y1=\"203\" x2=\"384\" y2=\"203\" stroke=\"#2C7A4B\" stroke-width=\"3\"/><line x1=\"360\" y1=\"210\" x2=\"390\" y2=\"210\" stroke=\"#2C7A4B\" stroke-width=\"3\"/><line x1=\"360\" y1=\"217\" x2=\"384\" y2=\"217\" stroke=\"#2C7A4B\" stroke-width=\"3\"/><line x1=\"360\" y1=\"224\" x2=\"376\" y2=\"224\" stroke=\"#2C7A4B\" stroke-width=\"3\"/></g><line x1=\"180\" y1=\"260\" x2=\"480\" y2=\"260\" stroke=\"#1B3A5C\" stroke-width=\"1\"/><line x1=\"180\" y1=\"255\" x2=\"180\" y2=\"265\" stroke=\"#1B3A5C\"/><line x1=\"480\" y1=\"255\" x2=\"480\" y2=\"265\" stroke=\"#1B3A5C\"/><text x=\"265\" y=\"280\" font-size=\"13\" font-weight=\"700\" fill=\"#1B3A5C\">≥ 5 × diameter straight run</text><g transform=\"translate(480,208)\"><rect x=\"0\" y=\"-26\" width=\"70\" height=\"52\" rx=\"6\" fill=\"#0E6E6B\"/><circle cx=\"35\" cy=\"0\" r=\"16\" fill=\"#FAFBFD\"/><text x=\"35\" y=\"4\" font-size=\"10\" text-anchor=\"middle\" fill=\"#1B3A5C\">METER</text></g><text x=\"500\" y=\"250\" font-size=\"11\" fill=\"#1B3A5C\">meter now sees</text><text x=\"500\" y=\"264\" font-size=\"11\" fill=\"#1B3A5C\">fair, even flow</text><defs><marker id=\"metering-3-7-metering-arrowR\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0 0 L6 3 L0 6 z\" fill=\"#C0392B\"/></marker></defs>"
          },
          {
            "type": "h",
            "text": "The exhaustive failure list: every way an install can lie"
          },
          {
            "type": "points",
            "title": "Installation faults that corrupt the reading (and which way they push it)",
            "items": [
              "Insufficient straight pipe upstream — swirl and asymmetry from a bend, tee, or valve reach the rotor/electrodes; typically reads HIGH on the fast side, and unpredictably overall. GWCL's '5 times diameter' uPVC spacer between stopcock and meter is the direct cure.",
              "Reversed flow direction — the arrow on the body points against the flow. Mechanical meters under-register or stall; some run backwards. Always confirm the arrow before locking the stopcock.",
              "Partially full bore (under-filled pipe) — air occupies part of the cross-section, so the meter counts velocity over a smaller effective area and reads HIGH on mechanical, and electromagnetically the electrodes lose contact with water. GWCL's rule to keep the meter set on a wetted perimeter of 1 (completely full) and to flush before locking exists for this reason.",
              "Strainer omitted or clogged — debris jams or wears the moving element (mechanical) and abrades electrodes; a clogged strainer also throttles flow and starves the meter. The strainer must sit upstream, after the sluice valve.",
              "Coupling the meter directly to a stopcock or safety valve — the valve's flow disturbance arrives at the meter with no buffer; GWCL explicitly forbids coupling the meter to a stopcock or safety valve for accurate measurement.",
              "Air pockets trapped at a high point — for electromagnetic meters mounted at the system high point, air sits on the electrodes and breaks the signal; for mechanical meters, passing air spins the rotor and inflates the reading. Install on a rising/vertical run with the meter never at the apex.",
              "Electromagnetic sensor mounted with electrodes at 12 and 6 o'clock — air collects at the top electrode and sediment buries the bottom one; mount so electrodes sit at the 3 and 9 o'clock (horizontal) plane.",
              "Poor or missing grounding on an electromagnetic meter — stray electrical noise and lightning swamp the millivolt signal, producing drifting or jumping readings; bonding straps (metal pipe) or grounding rings (plastic/lined pipe) must tie the sensor body to both flanges.",
              "Over-tightened or unevenly torqued flange bolts — crushes the gasket into the bore, distorts the sensor, and can crack the meter; tighten evenly to the manufacturer's torque with the gasket bore larger than the meter bore.",
              "Meter oversized relative to flow — a meter sized to the pipe instead of the demand runs below its minimum flow most of the day, where mechanical meters under-register sharply. GWCL sizes the meter one step below the pipe (e.g. 15 mm meter on 19 mm pipe) precisely to keep it in its accurate band.",
              "Meter buried or below grade — water ingress, corrosion, and an unreadable register; install at least 100 mm above ground level.",
              "Gasket protruding into the bore — an over-large or mis-centred gasket creates a step that trips the flow and disturbs the profile right at the sensor face; inner diameter must exceed the bore."
            ]
          },
          {
            "type": "h",
            "text": "Choosing the meter: a decision matrix"
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Mechanical vs Electromagnetic — when to specify which",
              "caption": "GWCL runs both families. Mechanical (turbine/Woltmann) meters are simple, self-powered, and field-serviceable; electromagnetic meters have no moving parts, hold accuracy at very low flows, and tolerate dirty water — at the cost of power, grounding, and straight-pipe discipline.",
              "columns": [
                {
                  "head": "Mechanical (turbine / Woltmann)",
                  "items": [
                    "No external power — reads on the dial",
                    "Lower first cost, easy to certify and swap",
                    "Needs a strainer — moving parts wear on debris",
                    "Under-registers at very low flow (worn bearings)",
                    "Pressure loss across the rotor",
                    "Best for clean potable lines, DN50+ bulk turbine"
                  ]
                },
                {
                  "head": "Electromagnetic (mag-flow)",
                  "items": [
                    "No moving parts — minimal wear, long life",
                    "Accurate across a very wide flow range, incl. low flow",
                    "Needs power, grounding, and full-bore wet sensor",
                    "Tolerates suspended solids / dirty water",
                    "Negligible pressure loss (open bore)",
                    "Best for raw water, variable demand, hard-to-access bulk meters"
                  ]
                }
              ]
            }
          },
          {
            "type": "svg",
            "title": "Electromagnetic meter: why electrodes live at 3 and 9 o'clock",
            "caption": "A mag meter reads the voltage the moving water induces across two electrodes (Faraday). Air collects at the crown and sediment at the invert — put electrodes vertical and one of them stops touching clean water. Horizontal electrodes stay wetted in every condition.",
            "viewBox": "0 0 760 340",
            "body": "<defs><radialGradient id=\"mt3em-water\" cx=\"50%\" cy=\"55%\" r=\"60%\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></radialGradient></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"328\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">ELECTRODE ORIENTATION: the wrong way and the right way</text><g><circle cx=\"200\" cy=\"180\" r=\"92\" fill=\"#FFFFFF\" stroke=\"#C0392B\" stroke-width=\"3\"/><circle cx=\"200\" cy=\"180\" r=\"78\" fill=\"url(#mt3em-water)\"/><path d=\"M129 147 A78 78 0 0 1 271 147 L271 162 A78 78 0 0 0 129 162 Z\" fill=\"#EAF4FB\"/><text x=\"166\" y=\"158\" font-size=\"10.5\" fill=\"#1B3A5C\">air pocket</text><path d=\"M136 216 Q200 252 264 216 L264 232 Q200 262 136 232 Z\" fill=\"#B59B6A\"/><text x=\"170\" y=\"236\" font-size=\"10.5\" fill=\"#5C4A1B\">sediment</text><circle cx=\"200\" cy=\"106\" r=\"9\" fill=\"#C0392B\"/><circle cx=\"200\" cy=\"254\" r=\"9\" fill=\"#C0392B\"/><text x=\"216\" y=\"102\" font-size=\"11\" font-weight=\"700\" fill=\"#C0392B\">electrode in AIR</text><text x=\"216\" y=\"262\" font-size=\"11\" font-weight=\"700\" fill=\"#C0392B\">electrode in SEDIMENT</text><text x=\"146\" y=\"306\" font-size=\"13\" font-weight=\"700\" fill=\"#C0392B\">✗ WRONG: vertical electrodes</text></g><g><circle cx=\"556\" cy=\"180\" r=\"92\" fill=\"#FFFFFF\" stroke=\"#2C7A4B\" stroke-width=\"3\"/><circle cx=\"556\" cy=\"180\" r=\"78\" fill=\"url(#mt3em-water)\"/><path d=\"M485 147 A78 78 0 0 1 627 147 L627 160 A78 78 0 0 0 485 160 Z\" fill=\"#EAF4FB\"/><path d=\"M492 216 Q556 250 620 216 L620 230 Q556 258 492 230 Z\" fill=\"#B59B6A\"/><circle cx=\"478\" cy=\"180\" r=\"9\" fill=\"#2C7A4B\"/><circle cx=\"634\" cy=\"180\" r=\"9\" fill=\"#2C7A4B\"/><text x=\"404\" y=\"160\" font-size=\"11\" font-weight=\"700\" fill=\"#2C7A4B\">always</text><text x=\"394\" y=\"174\" font-size=\"11\" font-weight=\"700\" fill=\"#2C7A4B\">in water</text><text x=\"650\" y=\"160\" font-size=\"11\" font-weight=\"700\" fill=\"#2C7A4B\">always</text><text x=\"650\" y=\"174\" font-size=\"11\" font-weight=\"700\" fill=\"#2C7A4B\">in water</text><text x=\"478\" y=\"306\" font-size=\"13\" font-weight=\"700\" fill=\"#2C7A4B\">✓ RIGHT: electrodes at 3 &amp; 9 o'clock</text></g><rect x=\"300\" y=\"84\" width=\"166\" height=\"118\" rx=\"9\" fill=\"#FFFFFF\" stroke=\"#E0E6ED\"/><text x=\"314\" y=\"104\" font-size=\"12\" font-weight=\"700\" fill=\"#0E6E6B\">Faraday in one line</text><text x=\"314\" y=\"124\" font-size=\"11\" fill=\"#1B3A5C\">water moving through a</text><text x=\"314\" y=\"139\" font-size=\"11\" fill=\"#1B3A5C\">magnetic field induces a</text><text x=\"314\" y=\"154\" font-size=\"11\" fill=\"#1B3A5C\">voltage ∝ velocity —</text><text x=\"314\" y=\"169\" font-size=\"11\" fill=\"#1B3A5C\">read ACROSS the flow.</text><text x=\"314\" y=\"190\" font-size=\"10.5\" fill=\"#C0392B\">No water contact = no reading.</text>"
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "GWCL DN50+ mechanical meter assembly — the train in order",
              "caption": "Read left to right, this is the SOP sequence for a mechanical bulk meter (DN50 and above). Each component exists to protect the one that measures.",
              "steps": [
                {
                  "label": "Service pipe + coupling",
                  "sub": "swan-neck arm coupled to the cleaned, cut service line"
                },
                {
                  "label": "Sluice valve",
                  "sub": "isolation on the upper/flanged swan-neck end"
                },
                {
                  "label": "Strainer",
                  "sub": "after the sluice valve — traps debris"
                },
                {
                  "label": "5D S/F spacer",
                  "sub": "flanged to the strainer — straightens the flow"
                },
                {
                  "label": "METER (arrow with flow)",
                  "sub": "coupled to the 5D plain end via maxifit adapter"
                },
                {
                  "label": "3D D/F spacer",
                  "sub": "settling length downstream of the meter"
                },
                {
                  "label": "Sluice / non-return valve",
                  "sub": "downstream isolation; then the other swan-neck arm"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Sizing and accuracy — what the international standards add"
          },
          {
            "type": "points",
            "title": "Numbers to hold onto",
            "items": [
              "Accuracy expectations: ±1.5–2% at normal and high flows; ±5% is the acceptable band at the low-flow (starting) range — and a meter drifting past ±5% over its life is due for replacement.",
              "Oversizing is silent revenue loss: a meter one size too big has a higher starting flow, so night-time trickles and small leaks pass unregistered (a 50 mm meter may only register accurately above ~0.5 L/s).",
              "Size by demand, not pipe: count the fixtures and convert to peak flow (the fixture-unit / Hunter's-curve method) — then pick the meter whose MID-range covers normal use.",
              "Scaling rule of thumb: service line one size smaller than the main; meter one size smaller than the service line.",
              "Straight runs: mechanical meters want 10D upstream + 5D downstream of straight pipe — and 15D upstream if there is no strainer.",
              "Protect the install: register face ~450–600 mm below the pit lid; 150–300 mm gravel base for drainage; bypass with a LOCKED valve on DN50+ so the meter can be swapped without cutting supply."
            ]
          },
          {
            "type": "callout",
            "label": "Flag for GWCL",
            "text": "The SOP's 5D upstream spacer is HALF the international 10D minimum for mechanical meters (15D without a strainer). Where the chamber allows, build the longer run — turbulence at the rotor is a permanent, invisible billing error."
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario: the 100 mm bulk meter reading 12% high",
            "text": "A district bulk meter on a DN100 raw-water main has been flagged: it reads about 12% higher than the sum of the downstream zone meters, and the discrepancy is worst at night. You open the chamber. The turbine meter is on a DN80 line (correctly sized one step below the DN100 main), arrow with flow, strainer present and clean. But the meter sits roughly 1.5 diameters downstream of a 90° elbow — there is no 5D straight spacer, because a previous crew shortened the run to fit the chamber. Diagnosis: the elbow throws the fast core to the outside of the bend, and with only ~1.5D of recovery the turbine samples that biased, swirling core and over-registers — exactly the distortion the 5D spacer prevents. The night bias is the clue: at low night flow the swirl persists relatively longer before decaying, so the error grows. Fix: insert a 5D straight spacer (S/F) between the elbow/strainer and the meter, re-flush to clear air, confirm wetted-perimeter-of-1, and re-verify against the zone meters. The register was never faulty — the pipe in front of it was."
          },
          {
            "type": "exercise",
            "prompt": "A field team installs a DN150 electromagnetic bulk meter horizontally on a long straight run with plenty of upstream pipe. Grounding rings are fitted to the plastic pipe at both ends. Within a week the reading drifts and occasionally drops to near zero for minutes at a time, always around midday when demand is lowest. The strainer is clean and the bore is reported full. Name the two most likely installation faults and the SOP fix for each.",
            "answer": "(1) Sensor orientation — most likely the sensor was mounted with electrodes at 12 and 6 o'clock instead of on the horizontal (3 & 9) axis. At low midday demand the line draws down slightly and air collects at the top electrode, breaking the millivolt signal and dropping the reading to near zero. Fix: rotate the sensor so the electrodes sit on the horizontal axis, per the GWCL orientation guideline, and confirm the meter is not at the system high point. (2) Grounding/bonding — drift suggests the grounding rings are not actually bonded to the sensor body and flanges, so stray electrical noise swamps the signal. Fix: connect bonding straps from the rings to both flanges with the 6 mm screws so the measuring area is held noise-free. The 'full bore' report should also be re-checked at the meter itself, not upstream."
          },
          {
            "type": "callout",
            "label": "Remember",
            "text": "Three numbers run the whole job: keep the bore on a wetted perimeter of 1 (completely full), give the meter at least 5 diameters of straight pipe in front of it, and size the meter one step below the pipe. Get those three right and most metering disputes never happen."
          }
        ],
        "sources": [
          {
            "title": "AWWA Manual M6, Water Meters — Selection, Installation, Testing, and Maintenance (American Water Works Association)"
          },
          {
            "title": "AWWA Manual M22, Sizing Water Service Lines and Meters (American Water Works Association)"
          },
          {
            "title": "ISO 4064 / OIML R 49, Water meters for cold potable water and hot water — metrological and technical requirements"
          },
          {
            "title": "GWCL Standard Operating Procedures for Water Distribution — Water Meter Installation (Sections: meters below DN50, mechanical DN50+, electromagnetic DN50+)"
          },
          {
            "title": "NotebookLM Deep Research synthesis — 29 imported sources",
            "note": "full Q&A in assets/gwcl-sop/research-notes.md"
          }
        ]
      },
      {
        "tier": 4,
        "title": "Connections & Mastery",
        "minutes": 10,
        "buildsOn": "Deep Dive",
        "recap": "You now know that accuracy lives in the install, not just the meter: full bore, 5 diameters of straight pipe, correct sizing, strainer upstream, arrow with flow, sensor electrodes horizontal, and a properly grounded mag-flow.",
        "teaser": "A meter is never alone in the network. The same hydraulics that fool a meter also drive bursts, dictate how you pressure-test, and decide whether a new service connection bills fairly. Let's wire metering into the rest of the SOP — then lock it in with a cheat-sheet and two mastery exercises.",
        "blocks": [
          {
            "type": "lead",
            "text": "Metering is the network's accountability layer — every other SOP either protects the meter's truth or is audited by it."
          },
          {
            "type": "h",
            "text": "How metering connects to the rest of the SOP"
          },
          {
            "type": "points",
            "title": "Cross-section links",
            "items": [
              "Bursts & leakage: the gap between a district bulk meter and the sum of its customer meters is non-revenue water — the headline symptom of bursts. A trustworthy meter install is what turns a vague 'we're losing water' into a measured, locatable loss.",
              "Pipe Laying: the same straight-run and full-bore hydraulics that protect a meter also govern where you can place one — you cannot lay a service that drops a meter right behind an elbow or at a high point and still expect truth.",
              "Pressure Testing: never test against a meter or a closed stopcock coupled to it; isolate with the sluice valve. Test pressures far exceed a meter's rating and will damage the register and gaskets.",
              "Disinfection (C651): chlorinated slugs run through new mains pass through meters; strainers catch the debris disinfection dislodges, and mag-flow meters tolerate the turbidity better than worn mechanical rotors.",
              "Flushing: GWCL's procedure to open the stopcock and flush before locking and fitting the meter exists to clear air and grit so the very first reading is on a full, clean bore — flushing is a metering step, not just a main-cleaning step.",
              "Valves & Hydrants: the sluice valve upstream and the sluice/non-return valve downstream are the meter's isolation kit — they let you certify, swap, or strainer-clean the meter without draining the zone.",
              "New Service Connections: meter sizing one step below the pipe, the 100 mm-above-ground rule, and the swan-neck/stopcock set are defined at the moment of connection — get them wrong here and you bill the customer wrong for years."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "hierarchy",
              "title": "Metering sits at the centre of the distribution SOP",
              "caption": "Other procedures feed the meter clean, full, isolated flow; the meter in turn feeds the network its accountability — non-revenue water, billing, and leak signals.",
              "root": {
                "label": "Trustworthy Meter Reading"
              },
              "children": [
                {
                  "label": "Flushing",
                  "sub": "delivers full, air-free bore"
                },
                {
                  "label": "Valves",
                  "sub": "isolation to service the meter"
                },
                {
                  "label": "Pipe Laying",
                  "sub": "straight run + no high point"
                },
                {
                  "label": "Pressure Testing",
                  "sub": "isolate meter before test"
                },
                {
                  "label": "Disinfection",
                  "sub": "strainer guards the rotor"
                },
                {
                  "label": "New Connections",
                  "sub": "correct sizing & set-up"
                },
                {
                  "label": "Bursts / NRW",
                  "sub": "audited by meter balance"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "Pocket cheat-sheet"
          },
          {
            "type": "steps",
            "title": "GWCL meter install — the field checklist",
            "items": [
              "Certify first: confirm the meter is GWCL-certified before it leaves the store.",
              "Size down one step: meter diameter one below pipe diameter (e.g. 15 mm meter on 19 mm pipe; 80 mm on 100 mm).",
              "Strainer upstream, after the isolation valve — never skip it on mechanical meters.",
              "Arrow with the flow — verify before locking the stopcock.",
              "Straight pipe ≥ 5 × diameter in front of the meter (the uPVC / 5D spacer); add a 3D spacer downstream on DN50+.",
              "Never couple the meter directly to a stopcock or safety valve.",
              "Flush before fitting: open stopcock, clear air and grit, then lock and install.",
              "Full bore — wetted perimeter of 1; meter not at the system high point.",
              "Mag-flow only: electrodes on the horizontal axis; bond straps (metal) or grounding rings (plastic) to both flanges; even, torqued bolts; gasket bore larger than meter bore.",
              "At least 100 mm above ground; cover the safety valve with its protective kit; backfill.",
              "Run water through and verify the meter registers correctly before you leave."
            ]
          },
          {
            "type": "exercise",
            "prompt": "A new domestic connection is made on a 25 mm (1\") HDPE service. Stores hand the crew a 25 mm meter. The crew is about to fit it directly onto the stopcock to save space in a tight chamber. State the two SOP breaches and what they should do instead.",
            "answer": "Breach 1 — sizing: on a 25 mm pipe the meter should be one step down, i.e. 20 mm, not 25 mm. A meter matched to the pipe runs below its accurate band at typical domestic flows and under-registers, costing GWCL revenue. Breach 2 — coupling to the stopcock: GWCL explicitly forbids coupling the meter to a stopcock (or safety valve) because the valve's flow disturbance reaches the meter with no buffer and corrupts accuracy. Instead: fit the correct 20 mm meter, install faucet sockets on both ends, keep a straight buffer of pipe ahead of the meter, mount it ≥100 mm above ground, and isolate with the stopcock at a distance — not bolted to the meter."
          },
          {
            "type": "exercise",
            "prompt": "During pressure testing of a newly laid DN100 main, a junior suggests leaving the new bulk meter in line 'so we can watch the flow during the test.' Why is this wrong, and what is the correct sequence relative to metering, flushing, and disinfection?",
            "answer": "Wrong because test pressures (typically 1.5× working pressure or higher) far exceed the meter's rated working pressure and will damage the register, bearings, and gaskets — and a meter is not a pressure gauge. Correct sequence: isolate or omit the meter using the sluice valve during the hydrostatic test; after the test passes, flush the main to clear debris and air, then disinfect per C651 and flush again, and only then install (or re-open to) the certified meter on a full, clean bore so its first reading is trustworthy. Metering is the last thing you commission, not the first."
          },
          {
            "type": "callout",
            "label": "Mastery check",
            "text": "If a meter is reading wrong, you should now instinctively interrogate the pipe before the meter: Is the bore full? Is there 5 diameters of straight run? Is it sized one step down? Is the strainer clear, the arrow right, the mag-flow grounded and horizontal? When you can diagnose a metering dispute without opening the meter, you have mastered the install — because you finally understand that the meter only ever reports the conditions you built around it."
          }
        ],
        "sources": []
      }
    ]
  },
  {
    "id": "connections",
    "name": "New Service Connections",
    "summary": "Bringing a customer onto the network — from application to a metered, road-crossed tap.",
    "cards": [
      {
        "q": "What exactly is a New Service Connection (NSC) in GWCL terms?",
        "a": "A link pipeline between GWCL's mains and the consumer's premises that connects the customer to the network for supply. It runs from the main up to the boundary of the premises — the customer is responsible for internal service lines beyond that boundary."
      },
      {
        "q": "What is the maximum allowable length of an NSC, and what does GWCL do if a property sits beyond it?",
        "a": "The maximum NSC length is 120 m. If a property is farther than that from a usable main, GWCL must carry out a mains extension so the 120 m limit is respected — you do not solve distance with a longer service pipe."
      },
      {
        "q": "What determines the size (diameter) of an NSC?",
        "a": "The estimated demand of the consumer. A small domestic dwelling gets a small-diameter service; a high-demand customer (institution, industry) gets a larger one. Demand drives diameter — not convenience or what is on the truck."
      },
      {
        "q": "What is the minimum burial depth for an NSC pipe?",
        "a": "A minimum of 0.45 m (18 inches), depending on the pipe diameter. The road-crossing procedure repeats this: expose the main and excavate to a minimum depth of 18 inches before laying."
      },
      {
        "q": "What two documents must a prospective customer submit with an NSC application?",
        "a": "A copy of an approved site plan and a valid building permit (the building permit only if required). These go to the district office in charge of the area where the property is located."
      },
      {
        "q": "What is Form A and who completes it?",
        "a": "Form A is the NSC registration form. GWCL personnel assigned to register applications complete it using information the applicant provides — name, Ghana Post address, purpose of service (e.g. domestic), and other required details."
      },
      {
        "q": "What are the three statutory time windows in the NSC procedure?",
        "a": "Inspection within 5 working days after Form A is completed; invoice within 5 working days from the day of inspection; and the connection carried out within 10 working days from the date of payment."
      },
      {
        "q": "Who confirms the mapping and who approves the estimate before invoicing?",
        "a": "The estimate goes to the regional office where the GIS officer confirms the mapping, and it is approved by the regional distribution manager on behalf of the regional chief manager."
      },
      {
        "q": "What are the three permitted ways the connection works can be executed?",
        "a": "(1) A pre-qualified private contractor excavates and lays service pipes while authorized GWCL staff tap the main and install the meter; (2) where no pre-qualified contractor is registered, GWCL staff do everything; (3) casual labour does excavation and backfilling only, and authorized GWCL staff do the pipelaying, tapping and meter installation."
      },
      {
        "q": "What minimum distance must a new tapping point keep from an existing tapping point on the main?",
        "a": "A minimum of 2 m from an existing tapping point on the main, where applicable. Tapping too close to an existing hole weakens the main and risks the saddle gaskets overlapping a defect."
      },
      {
        "q": "In the ferrule-tapping sequence, what is the role of the insertion rubber and the saddle?",
        "a": "The insertion rubber is cut to size and fixed between the saddle and the pipe at the connection point to form the seal. The saddle is then fixed around the main with its socket on top and fastened with bolts and nuts — it provides the threaded socket the ferrule screws into."
      },
      {
        "q": "After tapping, what is the prescribed order of fittings from the ferrule outlet to the customer?",
        "a": "Male coupling on the ferrule outlet, coupled to the service line, then stop cork, one side of the swan neck on the stop cork, safety valve and meter, 6-inch guard pipes with caps over the safety valve and meter, and finally the internal pipe network joined to the other side of the swan neck."
      },
      {
        "q": "Who is responsible for obtaining a DUR road-crossing permit when the service must cross a road?",
        "a": "The customer acquires the permit from DUR (Department of Urban Roads); the District ensures this happens and may facilitate it where necessary. DUR is the body mandated to construct, maintain and manage Ghana's urban road network."
      },
      {
        "q": "What two things must the operator do before backfilling and finishing the job?",
        "a": "Flush the service line (open the ferrule stalk, and later advise the customer to flush the internal system before use) and check the main pipe and along the service line for leakages, rectifying any before backfilling the main connection point."
      }
    ],
    "digests": [
      {
        "tier": 1,
        "title": "The Gist",
        "minutes": 2,
        "buildsOn": "",
        "recap": "",
        "teaser": "A new connection is the 120-metre umbilical cord between GWCL's main and a customer's gate — and it follows a clock.",
        "blocks": [
          {
            "type": "lead",
            "text": "A New Service Connection is the link pipeline that carries water from GWCL's main to the customer's boundary, and turning it on is a regulated, time-bound, metered procedure — not a casual tap-and-go."
          },
          {
            "type": "points",
            "title": "Six things to hold in your head",
            "items": [
              "Scope: the NSC runs from the main to the boundary of the premises only. Everything inside the boundary is the customer's own service line.",
              "Limits: maximum length 120 m, minimum burial depth 0.45 m (18 in). Diameter is set by the customer's estimated demand. If the main is too far, GWCL extends the main — it does not stretch the service.",
              "Paperwork: the customer applies at the district office with an approved site plan and a valid building permit, then GWCL completes Form A and creates a portal assignment for the NSC Estimator.",
              "The clock: inspection within 5 working days of Form A, invoice within 5 working days of inspection, connection within 10 working days of payment.",
              "Who does the digging: a pre-qualified contractor, or GWCL staff, or casual labour for excavation and backfill only — but tapping the main and installing the meter is ALWAYS authorized GWCL staff.",
              "The make-up: at the main you set a saddle and ferrule; at the surface you build a fitting train ending in a safety valve, meter, guard pipes and the swan neck into the customer's pipes."
            ]
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "The boundary is the legal seam of responsibility, and the meter is the financial one. GWCL owns the water and the connection up to the boundary; the customer owns the plumbing beyond it; the meter sits at the handover point so every drop that crosses is counted."
          }
        ],
        "sources": []
      },
      {
        "tier": 2,
        "title": "Core Mechanics",
        "minutes": 9,
        "buildsOn": "The Gist",
        "recap": "An NSC is the main-to-boundary link pipe: 120 m max, 0.45 m deep, sized by demand, granted through a clocked application-to-connection procedure with GWCL staff always doing the tap and meter.",
        "teaser": "Follow one application from a homeowner's site plan all the way to water hissing out of a flushed swan neck — and see exactly what happens at the saddle.",
        "blocks": [
          {
            "type": "lead",
            "text": "A service connection is really two journeys layered on top of each other: a paper journey through district and regional offices, and a physical journey of a drill bit through the wall of a pressurised main."
          },
          {
            "type": "h",
            "text": "First principles: why a connection is harder than it looks"
          },
          {
            "type": "p",
            "text": "You are asking to make a controlled hole in a pipe that is full of pressurised, treated water, and to do it without losing the water, without letting contamination in, and without weakening the main. That single constraint explains almost every rule that follows. You seal BEFORE you cut (the saddle and insertion rubber go on first), so the moment the drill breaks through, the leak path is already closed. You keep new taps 2 m from old ones so two weak points never sit side by side. You bury the pipe at least 0.45 m so traffic and tools above never reach it. And you flush and leak-check before backfilling, because once the trench is closed a mistake becomes an excavation."
          },
          {
            "type": "callout",
            "label": "Analogy",
            "text": "Think of tapping a live main like fitting a tap to a pressurised beer keg WITHOUT first letting the gas out. You would never punch the hole and then scramble for a fitting — the beer would be everywhere. Instead you clamp a sealed collar (the saddle) onto the keg, screw a valve (the ferrule) into that collar, and only then push the drill through the valve. The seal exists before the hole does. Open the valve and beer flows on demand; the keg never sprayed. The saddle is the collar, the ferrule is the valve, and the treated water is the beer you cannot afford to spill."
          },
          {
            "type": "h",
            "text": "The paper journey: application to invoice"
          },
          {
            "type": "steps",
            "title": "From the customer's gate to a paid invoice",
            "items": [
              "Apply at the district office for the area, attaching an approved site plan and a valid building permit (if required).",
              "GWCL personnel complete Form A from the applicant's details: name, Ghana Post address, purpose of service (e.g. domestic), and other required fields.",
              "Using the portal, GWCL creates an assignment for the NSC Estimator.",
              "The NSC Estimator inspects the premises within 5 working days of Form A for mapping and estimation — provided the applicant meets the field requirements.",
              "The estimate goes to the regional office: the GIS officer confirms the mapping and the regional distribution manager approves it on behalf of the regional chief manager.",
              "The qualified applicant receives an invoice within 5 working days from the day of inspection.",
              "After payment, the service connection is carried out within 10 working days."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "timeline",
              "title": "The three statutory clocks",
              "caption": "Each window is in WORKING days and starts from a specific trigger event — Form A, inspection, then payment.",
              "items": [
                {
                  "label": "Form A completed",
                  "sub": "Application registered; estimator assigned via portal",
                  "when": "Day 0"
                },
                {
                  "label": "Premises inspection",
                  "sub": "Mapping + estimation on site",
                  "when": "within 5 working days"
                },
                {
                  "label": "Invoice issued",
                  "sub": "After GIS confirmation + regional approval",
                  "when": "within 5 working days of inspection"
                },
                {
                  "label": "Payment",
                  "sub": "Customer settles the invoice",
                  "when": "Day of payment"
                },
                {
                  "label": "Connection effected",
                  "sub": "Excavate, lay, tap, meter",
                  "when": "within 10 working days of payment"
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "The physical journey: who digs, who taps"
          },
          {
            "type": "p",
            "text": "GWCL allows three execution models, but notice the constant running through all of them: cutting into the main and installing the meter is reserved for authorized GWCL staff. Excavation and backfilling are the only tasks that can be delegated outward, because they carry no risk to network integrity or revenue measurement."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Three ways to execute the connection",
              "caption": "The dividing line is always the same: the tap on the main and the meter belong to GWCL staff.",
              "columns": [
                {
                  "head": "Pre-qualified contractor",
                  "items": [
                    "Has met set GWCL safety standards",
                    "Excavates and lays service pipes",
                    "GWCL staff tap the main + install meter",
                    "Used where region has registered contractors"
                  ]
                },
                {
                  "head": "GWCL staff (full)",
                  "items": [
                    "Used where no pre-qualified contractor is registered",
                    "GWCL does excavation",
                    "GWCL does laying",
                    "GWCL does tapping + meter"
                  ]
                },
                {
                  "head": "Casual labour",
                  "items": [
                    "Individual or small organized group",
                    "Excavation and backfilling ONLY",
                    "GWCL staff do pipelaying",
                    "GWCL staff tap main + install meter"
                  ]
                }
              ]
            }
          },
          {
            "type": "h",
            "text": "At the main: the saddle-and-ferrule tap, step by step"
          },
          {
            "type": "steps",
            "title": "The connection make-up (GWCL road-crossing / connection procedure)",
            "items": [
              "Expose the main and excavate to a minimum depth of 18 in; lay and backfill the service line from the main to the customer's boundary.",
              "Keep the new tap a minimum of 2 m from any existing tapping point on the main, where applicable.",
              "Clean the exposed section of the main with fresh water.",
              "Cut the insertion rubber to size and fix it between the saddle and the pipe at the connection point.",
              "Fix the saddle around the main with the socket on top and fasten properly with bolts and nuts.",
              "Remove the ferrule body, apply yarn on the male thread of the main ferrule, and install it in the socket of the saddle.",
              "Remove the tongue of the ferrule with a ferrule key and perforate the pipe with a drill.",
              "Fix back the tongue and body of the ferrule and lock the ferrule.",
              "Fix the male coupling on the ferrule outlet and couple it to the service line.",
              "Open the stalk of the ferrule to flush the service line.",
              "Fix the stop cork; fix one side of the swan neck on the stop cork.",
              "Fix the safety valve and meter; fix 6 in guard pipes with caps over the safety valve and meter.",
              "Liaise with the customer to join the internal network to the other side of the swan neck.",
              "Check the main and along the service line for leakages and rectify any; backfill the main connection point.",
              "Advise the customer to open taps and flush the internal system before water usage."
            ]
          },
          {
            "type": "svg",
            "title": "Anatomy of a saddle-and-ferrule tap on a live main",
            "caption": "Seal first, cut second: the insertion rubber and saddle are clamped on before the ferrule drill ever touches the pipe wall. Flow path shown in blue from main to the metered swan neck.",
            "viewBox": "0 0 760 360",
            "body": "<defs><linearGradient id=\"connections-2-12-connections-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><linearGradient id=\"connections-2-12-connections-pipe\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9AA3AE\"/><stop offset=\"0.5\" stop-color=\"#E0E6ED\"/><stop offset=\"1\" stop-color=\"#9AA3AE\"/></linearGradient></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"348\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Saddle-and-ferrule tap on a pressurised main</text><rect x=\"24\" y=\"250\" width=\"712\" height=\"70\" fill=\"#EFE7DA\"/><text x=\"30\" y=\"312\" font-size=\"11\" fill=\"#8A7B63\">native ground</text><rect x=\"24\" y=\"262\" width=\"360\" height=\"34\" rx=\"6\" fill=\"url(#connections-2-12-connections-pipe)\" stroke=\"#7A828C\"/><rect x=\"24\" y=\"270\" width=\"360\" height=\"18\" fill=\"url(#connections-2-12-connections-water)\" opacity=\"0.85\"/><text x=\"40\" y=\"284\" font-size=\"12\" font-weight=\"700\" fill=\"#fff\">DISTRIBUTION MAIN (treated water, under pressure)</text><path d=\"M150 262 q40 -30 80 0\" fill=\"none\" stroke=\"#2C7A4B\" stroke-width=\"3\"/><rect x=\"178\" y=\"246\" width=\"24\" height=\"18\" rx=\"3\" fill=\"#C0392B\"/><text x=\"150\" y=\"238\" font-size=\"11\" fill=\"#2C7A4B\">insertion rubber (seals BEFORE the cut)</text><rect x=\"182\" y=\"196\" width=\"16\" height=\"54\" fill=\"#7A828C\"/><circle cx=\"190\" cy=\"196\" r=\"14\" fill=\"#0E6E6B\"/><text x=\"210\" y=\"200\" font-size=\"12\" font-weight=\"700\" fill=\"#0E6E6B\">ferrule (screws into saddle socket)</text><text x=\"210\" y=\"216\" font-size=\"11\" fill=\"#5A6470\">drill perforates main THROUGH the ferrule</text><circle cx=\"190\" cy=\"279\" r=\"4\" fill=\"#C0392B\"/><text x=\"196\" y=\"300\" font-size=\"10\" fill=\"#C0392B\">tap hole</text><path d=\"M190 182 L420 182\" stroke=\"#2980B9\" stroke-width=\"10\" fill=\"none\"/><rect x=\"420\" y=\"150\" width=\"14\" height=\"40\" rx=\"3\" fill=\"#34495E\"/><text x=\"402\" y=\"142\" font-size=\"11\" fill=\"#34495E\">stop cork</text><path d=\"M434 165 q30 -40 60 0\" fill=\"none\" stroke=\"#2980B9\" stroke-width=\"10\"/><text x=\"452\" y=\"118\" font-size=\"11\" fill=\"#2980B9\">swan neck</text><rect x=\"500\" y=\"150\" width=\"18\" height=\"40\" rx=\"3\" fill=\"#2C7A4B\"/><text x=\"492\" y=\"206\" font-size=\"10\" fill=\"#2C7A4B\">safety valve</text><rect x=\"528\" y=\"148\" width=\"40\" height=\"44\" rx=\"4\" fill=\"#1B3A5C\"/><circle cx=\"548\" cy=\"170\" r=\"12\" fill=\"#E0E6ED\"/><text x=\"542\" y=\"174\" font-size=\"11\" font-weight=\"700\" fill=\"#1B3A5C\">M</text><text x=\"524\" y=\"210\" font-size=\"10\" fill=\"#1B3A5C\">meter</text><rect x=\"498\" y=\"130\" width=\"74\" height=\"14\" rx=\"3\" fill=\"none\" stroke=\"#9AA3AE\" stroke-dasharray=\"4 3\"/><text x=\"576\" y=\"140\" font-size=\"10\" fill=\"#9AA3AE\">6\" guard pipes + caps</text><path d=\"M576 178 L700 178\" stroke=\"#2980B9\" stroke-width=\"8\"/><rect x=\"700\" y=\"160\" width=\"30\" height=\"40\" rx=\"3\" fill=\"#7A828C\"/><text x=\"640\" y=\"170\" font-size=\"11\" font-weight=\"700\" fill=\"#1B3A5C\">to customer</text><text x=\"640\" y=\"152\" font-size=\"10\" fill=\"#5A6470\">(internal line, customer's responsibility)</text><line x1=\"690\" y1=\"205\" x2=\"690\" y2=\"262\" stroke=\"#C0392B\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"648\" y=\"250\" font-size=\"11\" font-weight=\"700\" fill=\"#C0392B\">BOUNDARY</text><path d=\"M120 305 L120 287\" stroke=\"#1B3A5C\" stroke-width=\"1\"/><path d=\"M120 305 L132 305\" stroke=\"#1B3A5C\" stroke-width=\"1\"/><text x=\"126\" y=\"302\" font-size=\"10\" fill=\"#1B3A5C\">min 0.45 m (18\") cover</text>"
          },
          {
            "type": "callout",
            "label": "Key insight",
            "text": "Every fitting between the ferrule and the customer has a job: the stop cork lets you isolate the service without disturbing the main, the swan neck gives a flexible loop that absorbs ground movement and lifts the meter to a readable height, the safety valve protects against backflow and surge, and the 6-inch guard pipes shield the valve and meter from being crushed during backfill or by traffic. Skip one and you create a future fault."
          },
          {
            "type": "h",
            "text": "When the service must cross a road"
          },
          {
            "type": "points",
            "title": "Road-crossing essentials",
            "items": [
              "The customer must acquire a permit from DUR (Department of Urban Roads) for the crossing; the District ensures this and may facilitate it.",
              "DUR is the body under the Ministry of Roads and Highways mandated to construct, maintain and manage Ghana's urban road network — so the road is their jurisdiction, not GWCL's.",
              "Maintain the same minimum 18 in depth across the crossing; greater cover protects against traffic loading.",
              "All works are carried out in compliance with GWCL's Health and Safety Standards."
            ]
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario — a domestic connection in a district",
            "text": "A homeowner in a GWCL district applies on 1 June with an approved site plan and building permit. GWCL completes Form A the same day and assigns the NSC Estimator on the portal. The estimator inspects by 6 June (within 5 working days), maps the plot and finds the nearest main is 90 m away across a residential road — within the 120 m limit, so no mains extension is needed, but a DUR road-crossing permit is required. The GIS officer confirms the mapping; the regional distribution manager approves; an invoice is issued by 11 June (within 5 working days of inspection). The customer pays on 15 June. Because the region has pre-qualified contractors, a contractor excavates the 90 m trench to 0.45 m and lays the service to the boundary, then authorized GWCL staff clean the main, clamp the saddle with insertion rubber, screw in and drill the ferrule, build the stop-cork-to-meter train with guard pipes, flush, leak-check and backfill — all completed by 29 June (within 10 working days of payment). The homeowner is advised to flush internal taps before use."
          },
          {
            "type": "exercise",
            "prompt": "A customer's plot is 140 m from the nearest distribution main. Can GWCL simply lay a 140 m service pipe to reach them? If not, what is the correct action, and what is the underlying rule?",
            "answer": "No. The maximum NSC length is 120 m, so a 140 m service pipe is not permitted. The correct action is for GWCL to carry out a mains extension that brings a usable main to within 120 m of the premises, after which a compliant NSC can be laid. The underlying principle is that long service pipes suffer excessive head loss, are hard to maintain and locate, and shift network responsibility too far from the main — so distance is solved by extending GWCL-owned mains, never by stretching the customer's link pipe."
          }
        ],
        "sources": []
      },
      {
        "tier": 3,
        "title": "Deep Dive",
        "minutes": 20,
        "buildsOn": "Core Mechanics",
        "recap": "You already know an NSC is the link pipe from GWCL's main to the customer's boundary, that it follows Form A through inspection, invoice and connection, and that the live tap is made with a saddle, ferrule, stop cork, swan neck, safety valve and meter.",
        "teaser": "But WHY a saddle-and-ferrule instead of cutting the main? WHY 2 m between taps, 0.45 m of cover, 120 m maximum, brass on the ferrule and a swan neck that loops upward? Every dimension in the SOP is the answer to a force, a failure mode or a contamination path. Let's derive them from first principles.",
        "blocks": [
          {
            "type": "lead",
            "text": "A new service connection is a controlled, deliberate wound made in a live, pressurised, disinfected pipe — and every rule in the SOP exists to stop that wound from bleeding, infecting, or tearing the main apart."
          },
          {
            "type": "p",
            "text": "Start from the physics of what you are touching. A GWCL distribution main is a pressure vessel. The water inside sits at roughly 1.5 to 4 bar (about 15 to 40 m of head). Pressure does not care which direction it pushes — it acts equally outward on every square millimetre of the pipe wall. The instant your drill bit breaks through, that pressure has a new exit, and water will leave through the hole at a velocity set by the head behind it. The saddle-and-ferrule method exists for one reason: to give the water somewhere controlled to go BEFORE you open the hole, so the main is never, for even one second, an open wound spraying into an excavation."
          },
          {
            "type": "h",
            "text": "First principles: why not just cut the main and insert a tee?"
          },
          {
            "type": "p",
            "text": "You could shut the main, depressurise the zone, cut out a section and bolt in a tee fitting. GWCL does exactly that for large branches. But for a single household service it would be madness: you would have to close valves, drain and depressurise a whole street, interrupt every customer upstream and downstream, admit air and dirty water into a clean main, and then re-disinfect and re-pressurise. A direct tap under pressure — saddle, then ferrule, then drill — lets you add one customer without ever taking the main out of service. The trade-off is that you are now drilling a hole in a wall that is actively trying to push water back at you, so the sequence and the components must be perfect."
          },
          {
            "type": "callout",
            "label": "The analogy — tapping a keg without spilling the beer",
            "text": "Picture a full, pressurised beer keg. You don't pull the bung out and hope — beer would erupt everywhere. You screw a tap fitting firmly onto the keg first (the SADDLE: a clamp that seals a strong base to the curved surface). Then you push the spear/valve down through the bung so the valve is seated and closed around the spike before any beer can escape (the FERRULE: a valve body installed into the saddle while still closed). Only then do you drive the spike through into the beer (the DRILL through the ferrule). The valve is already wrapped around the hole, so when you open the tap, beer flows out of the spout you chose — not out of the hole you made. The GWCL ferrule is a self-contained keg tap: you build the valve onto the main, then drill THROUGH the valve, so the main is controlled the moment it is breached."
          },
          {
            "type": "p",
            "text": "That analogy maps one-to-one onto the SOP steps. The saddle (steps 4 to 5) is the clamp that bolts a sealed socket onto the curved main. The ferrule (steps 6 to 8) is the keg tap: you install its body into the saddle socket while it is closed, then withdraw the 'tongue' and drill the main THROUGH the ferrule, then re-seat the tongue to lock it. Because the ferrule already surrounds the hole, the breach is captured the instant it is made. The stop cork (step 12) is a second, downstream shut-off so you can isolate the service later without disturbing the main. The swan neck (step 13) is a deliberate upward loop — a goose-neck of pipe — that absorbs ground movement and traps grit. Every later step (safety valve, meter, guard pipes, flush, backfill, leak check) is about protecting and proving that controlled wound."
          },
          {
            "type": "diagram",
            "spec": {
              "type": "flow",
              "title": "The live-tap force-control sequence (why this order is non-negotiable)",
              "steps": [
                {
                  "label": "Clamp the saddle",
                  "sub": "Seal a rigid base to the curved main BEFORE any hole exists — gives the ferrule something solid to thread into"
                },
                {
                  "label": "Thread in the closed ferrule",
                  "sub": "Install the valve body while it is still sealed — the valve now surrounds the future hole"
                },
                {
                  "label": "Withdraw tongue & drill",
                  "sub": "Perforate the main THROUGH the ferrule bore — pressure is captured by the ferrule, not the open trench"
                },
                {
                  "label": "Re-seat tongue & lock",
                  "sub": "Close the ferrule — main is now tapped but shut, zero water lost"
                },
                {
                  "label": "Build service downstream",
                  "sub": "Stop cork, swan neck, safety valve, meter, guard pipes — all behind the closed ferrule"
                },
                {
                  "label": "Flush, leak-check, backfill",
                  "sub": "Open ferrule to flush, prove no leaks, advise customer to flush internal pipes"
                }
              ],
              "orientation": "vertical",
              "caption": "If you reverse any two of the first four steps you either cannot seat the ferrule or you open the main with nothing to capture it. The order IS the safety system."
            }
          },
          {
            "type": "h",
            "text": "Where every SOP number comes from — derived, not memorised"
          },
          {
            "type": "points",
            "title": "The dimensional rules of an NSC and the force or failure each one defeats",
            "items": [
              "120 m maximum NSC length — friction and pressure loss. A long, thin service line behaves like a long straw: head loss climbs with length and falls steeply with diameter (Hazen-Williams: loss is proportional to length, and roughly to 1/d^4.87). Beyond ~120 m the customer's tap pressure collapses and the answer is a MAINS EXTENSION, not a longer service. The 120 m rule forces GWCL to extend the network rather than starve a far customer.",
              "0.45 m (18 inch) minimum cover — external load and damage. Cover protects the pipe from traffic wheel loads, from the sun's UV and heat on plastic, from accidental strikes by other diggers, and from frost or surface scour. Shallower than 0.45 m and a passing truck or a careless shovel finds the pipe; the rule trades a little extra digging for decades of protection.",
              "2 m minimum from an existing tapping point — stress concentration. Every tap is a hole, and every hole is a weak spot that concentrates stress in the pipe wall. Two holes close together let their stress fields overlap, and the ligament of pipe between them can tear, especially in older AC or DI mains. The 2 m spacing keeps each wound in 'fresh' pipe so the main is never perforated like a stamp.",
              "Saddle socket on TOP of the main — air, grit and drainage. Tapping the crown (top) keeps the service take-off above the silt and sediment that settle on the invert (bottom) of the main, and it lets any trapped air vent upward into the service rather than collecting at the tap. A bottom tap would suck grit straight into the customer's meter.",
              "Swan neck (goose-neck loop) — ground movement and thermal expansion. The upward loop is a built-in expansion joint. Soil settles, traffic vibrates, and pipe expands and contracts with temperature; a rigid straight stub would crack at the ferrule. The loop flexes instead, and its high point also traps a little air and grit away from the meter.",
              "Guard pipes (6 inch with caps) over safety valve and meter — mechanical and tamper protection. The valve and meter are the fragile, expensive, revenue-critical parts. A guard pipe is a sacrificial sleeve that takes the knock from a footfall, a wheel or a falling block, and the cap keeps soil and water out so the fittings stay readable and operable.",
              "Yarn on the ferrule male thread (step 6) — thread sealing. Yarn (jointing fibre) packed into the male thread swells slightly and fills the helical gap between male and female threads, sealing the pressure path so the joint between ferrule and saddle does not weep.",
              "Flush before stop cork / before meter / before customer use (steps 11, 18, 19) — contamination control. Drilling sheds metal swarf and plastic shavings, and the trench is full of soil bacteria. Flushing pushes that debris and any contamination OUT through the open end before it can reach the meter or the customer's plumbing, mirroring the disinfection-and-flush logic of the mains procedures.",
              "Backfill the connection point LAST (step 18, after leak check) — verification before burial. You never bury a joint you have not watched hold pressure. Leaks are cheap to fix while exposed and ruinously expensive once under a road. The SOP deliberately puts the leak check before the backfill."
            ]
          },
          {
            "type": "svg",
            "title": "Anatomy of a live tap — saddle, ferrule and the captured hole",
            "caption": "Cross-section through a GWCL service connection at the main. The ferrule is a valve built ONTO the main before the hole is drilled through it, so the breach is controlled from the instant it is made.",
            "viewBox": "0 0 760 360",
            "body": "<defs><linearGradient id=\"connections-3-9-connL3-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><linearGradient id=\"connections-3-9-connL3-brass\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#C9A227\"/><stop offset=\"1\" stop-color=\"#9C7A14\"/></linearGradient></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"348\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">Live tap on a pressurised main — captured-hole detail</text><g><rect x=\"40\" y=\"230\" width=\"320\" height=\"70\" rx=\"6\" fill=\"#9AA3AE\"/><rect x=\"40\" y=\"244\" width=\"320\" height=\"42\" fill=\"url(#connections-3-9-connL3-water)\"/><text x=\"60\" y=\"270\" font-size=\"13\" font-weight=\"700\" fill=\"#FFFFFF\">DISTRIBUTION MAIN (pressurised 1.5–4 bar)</text><text x=\"60\" y=\"288\" font-size=\"11\" fill=\"#E0E6ED\">grit / silt settles on invert (bottom)</text></g><g><path d=\"M150 232 q40 -34 80 0\" fill=\"none\" stroke=\"#1B3A5C\" stroke-width=\"9\"/><text x=\"150\" y=\"206\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">SADDLE (clamps crown of main)</text></g><g><rect x=\"178\" y=\"150\" width=\"24\" height=\"58\" rx=\"3\" fill=\"url(#connections-3-9-connL3-brass)\" stroke=\"#6E5410\"/><text x=\"210\" y=\"168\" font-size=\"12\" font-weight=\"700\" fill=\"#9C7A14\">FERRULE (brass valve)</text><text x=\"210\" y=\"184\" font-size=\"11\" fill=\"#5A6470\">installed CLOSED, then drilled THROUGH</text></g><line x1=\"190\" y1=\"208\" x2=\"190\" y2=\"244\" stroke=\"#C0392B\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/><text x=\"196\" y=\"232\" font-size=\"11\" fill=\"#C0392B\">drill path — hole captured by ferrule bore</text><g><rect x=\"176\" y=\"96\" width=\"28\" height=\"56\" rx=\"3\" fill=\"#0E6E6B\"/><text x=\"212\" y=\"120\" font-size=\"12\" font-weight=\"700\" fill=\"#0E6E6B\">STOP CORK (service shut-off)</text></g><g><path d=\"M190 96 q0 -40 80 -40 q60 0 60 36\" fill=\"none\" stroke=\"#2980B9\" stroke-width=\"12\"/><text x=\"250\" y=\"44\" font-size=\"12\" font-weight=\"700\" fill=\"#2980B9\">SWAN NECK (flex loop, traps air/grit high)</text></g><g><rect x=\"322\" y=\"92\" width=\"18\" height=\"44\" rx=\"3\" fill=\"#2C7A4B\"/><rect x=\"352\" y=\"92\" width=\"30\" height=\"44\" rx=\"3\" fill=\"#1B3A5C\"/><text x=\"392\" y=\"110\" font-size=\"12\" font-weight=\"700\" fill=\"#2C7A4B\">SAFETY VALVE</text><text x=\"392\" y=\"128\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">METER</text><rect x=\"316\" y=\"78\" width=\"74\" height=\"10\" rx=\"3\" fill=\"none\" stroke=\"#9AA3AE\" stroke-width=\"3\" stroke-dasharray=\"4 3\"/><text x=\"392\" y=\"74\" font-size=\"11\" fill=\"#5A6470\">6\" guard pipes + caps (sacrificial protection)</text></g><g><line x1=\"470\" y1=\"232\" x2=\"560\" y2=\"232\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><line x1=\"470\" y1=\"300\" x2=\"560\" y2=\"300\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><line x1=\"560\" y1=\"232\" x2=\"560\" y2=\"300\" stroke=\"#1B3A5C\" stroke-width=\"2\"/><text x=\"566\" y=\"270\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">min 0.45 m cover</text><text x=\"566\" y=\"286\" font-size=\"11\" fill=\"#5A6470\">defeats traffic load, UV, strikes</text></g><g><line x1=\"230\" y1=\"326\" x2=\"330\" y2=\"326\" stroke=\"#C0392B\" stroke-width=\"2\"/><text x=\"236\" y=\"344\" font-size=\"12\" font-weight=\"700\" fill=\"#C0392B\">min 2 m to next tap (stress fields must not overlap)</text></g>"
          },
          {
            "type": "svg",
            "title": "Why 120 m — the pressure budget of a service line",
            "caption": "A service line spends the main's pressure like a budget: the tap, every metre of small-bore pipe, the meter and any rise to the tank each take a cut. Around 120 m the budget is spent — beyond it the tap dribbles, which is why the SOP caps NSC length.",
            "viewBox": "0 0 760 360",
            "body": "<defs><linearGradient id=\"cn3pb-water\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A7FAA\"/><stop offset=\"1\" stop-color=\"#0F5C8A\"/></linearGradient><marker id=\"cn3pb-ah\" markerWidth=\"9\" markerHeight=\"9\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#0E6E6B\"/></marker></defs><rect x=\"6\" y=\"6\" width=\"748\" height=\"348\" rx=\"12\" fill=\"#FAFBFD\" stroke=\"#E6EAF0\"/><text x=\"24\" y=\"34\" font-size=\"16\" font-weight=\"700\" fill=\"#1B3A5C\">THE PRESSURE BUDGET: main → tap, every component takes a cut</text><rect x=\"40\" y=\"210\" width=\"56\" height=\"90\" rx=\"8\" fill=\"url(#cn3pb-water)\"/><text x=\"46\" y=\"200\" font-size=\"12\" font-weight=\"700\" fill=\"#1B3A5C\">MAIN</text><line x1=\"96\" y1=\"252\" x2=\"660\" y2=\"252\" stroke=\"#9AA3AE\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"96\" y1=\"252\" x2=\"660\" y2=\"252\" stroke=\"url(#cn3pb-water)\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"252\" r=\"8\" fill=\"#0E6E6B\"/><text x=\"100\" y=\"276\" font-size=\"10.5\" fill=\"#0E6E6B\">saddle + ferrule</text><rect x=\"356\" y=\"238\" width=\"34\" height=\"28\" rx=\"5\" fill=\"#1B3A5C\"/><text x=\"352\" y=\"282\" font-size=\"10.5\" fill=\"#1B3A5C\">meter</text><path d=\"M660 252 L660 196 L700 196\" fill=\"none\" stroke=\"#9AA3AE\" stroke-width=\"8\" stroke-linecap=\"round\"/><rect x=\"668\" y=\"160\" width=\"52\" height=\"34\" rx=\"5\" fill=\"#E2EFEE\" stroke=\"#0E6E6B\"/><text x=\"676\" y=\"181\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0E6E6B\">TANK</text><text x=\"610\" y=\"282\" font-size=\"10.5\" fill=\"#1B3A5C\">riser (height costs head)</text><text x=\"200\" y=\"240\" font-size=\"11\" fill=\"#2980B9\">small-bore friction: every metre costs</text><g><text x=\"40\" y=\"74\" font-size=\"12\" font-weight=\"700\" fill=\"#0E6E6B\">BUDGET LEDGER (typical 25 m head at the main)</text><rect x=\"40\" y=\"84\" width=\"320\" height=\"16\" rx=\"4\" fill=\"#0E6E6B\"/><text x=\"366\" y=\"97\" font-size=\"11\" fill=\"#0E6E6B\">25 m at the main</text><rect x=\"40\" y=\"106\" width=\"300\" height=\"16\" rx=\"4\" fill=\"#2980B9\"/><text x=\"346\" y=\"119\" font-size=\"11\" fill=\"#2980B9\">− tap &amp; fittings (~1.5 m)</text><rect x=\"40\" y=\"128\" width=\"190\" height=\"16\" rx=\"4\" fill=\"#2980B9\" opacity=\"0.8\"/><text x=\"236\" y=\"141\" font-size=\"11\" fill=\"#2980B9\">− friction over 120 m of 25 mm pipe (~9 m)</text><rect x=\"40\" y=\"150\" width=\"160\" height=\"16\" rx=\"4\" fill=\"#B5731C\"/><text x=\"206\" y=\"163\" font-size=\"11\" fill=\"#B5731C\">− meter (~1.5 m)</text><rect x=\"40\" y=\"172\" width=\"100\" height=\"16\" rx=\"4\" fill=\"#C0392B\"/><text x=\"146\" y=\"185\" font-size=\"11\" fill=\"#C0392B\">− rise to roof tank (~6 m)</text><line x1=\"40\" y1=\"196\" x2=\"360\" y2=\"196\" stroke=\"#E0E6ED\"/><text x=\"40\" y=\"206\" font-size=\"0\" fill=\"#1B3A5C\">.</text></g><rect x=\"420\" y=\"60\" width=\"310\" height=\"64\" rx=\"9\" fill=\"#FFF7F5\" stroke=\"#E8C8C2\"/><text x=\"434\" y=\"80\" font-size=\"12\" font-weight=\"700\" fill=\"#C0392B\">≈ 7 m arrives at the tap.</text><text x=\"434\" y=\"98\" font-size=\"11.5\" fill=\"#C0392B\">Double the length and friction alone eats the rest —</text><text x=\"434\" y=\"114\" font-size=\"11.5\" fill=\"#C0392B\">that is why the SOP caps an NSC at 120 m.</text><line x1=\"96\" y1=\"320\" x2=\"660\" y2=\"320\" stroke=\"#0E6E6B\" stroke-width=\"2\" marker-end=\"url(#cn3pb-ah)\"/><text x=\"300\" y=\"338\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0E6E6B\">max 120 m — the budget line</text>"
          },
          {
            "type": "h",
            "text": "The decision matrix every estimator and crew lead carries in their head"
          },
          {
            "type": "diagram",
            "spec": {
              "type": "compare",
              "title": "Which connection method? Matching the SOP's three execution paths to site reality",
              "columns": [
                {
                  "head": "Pre-qualified private contractor (SOP path A)",
                  "items": [
                    "When: Region HAS registered, safety-vetted contractors",
                    "Who does what: contractor excavates & lays service pipe; GWCL staff do the tapping on the main + meter",
                    "Best for: high connection volume, urban districts, programme rollouts",
                    "Risk control: GWCL keeps the live main and the revenue meter in its own hands",
                    "Watch-out: contractor must meet GWCL safety standards or the path is void"
                  ]
                },
                {
                  "head": "GWCL staff do everything (SOP path B)",
                  "items": [
                    "When: Region has NO registered pre-qualified contractors",
                    "Who does what: GWCL staff excavate, lay, AND tap the main",
                    "Best for: remote districts, low volume, sensitive or large taps",
                    "Risk control: full control, but ties up skilled crews on digging",
                    "Watch-out: slowest on labour; reserve crews for the skilled tap"
                  ]
                },
                {
                  "head": "Casual labour + GWCL staff (SOP path C)",
                  "items": [
                    "When: a labourer or small organised group is available locally",
                    "Who does what: casuals do EXCAVATION + BACKFILL ONLY; GWCL staff lay pipe, tap main, set meter",
                    "Best for: stretching crews, hard manual ground, quick local mobilisation",
                    "Risk control: unskilled hands never touch the main or the meter",
                    "Watch-out: the skilled, regulated work stays strictly with GWCL"
                  ]
                }
              ],
              "caption": "All three paths share one invariant: tapping the live main and installing the meter are ALWAYS done by authorised GWCL staff. Only the digging and pipe-laying are delegated."
            }
          },
          {
            "type": "h",
            "text": "Best-practice numbers for taps, crossings and tamper-proofing"
          },
          {
            "type": "points",
            "title": "From the research",
            "items": [
              "Tap under pressure on purpose: positive pressure in the main keeps groundwater and soil OUT of the waterway while you cut — air-test the saddle/sleeve first, then hydrostatically test the sleeve-and-valve assembly (~15 min) before drilling.",
              "Road crossings: secure the permit first; lay a sleeve/duct under the pavement BEFORE it is paved so future repairs never cut the road; keep ≥1.0 m cover under the lowest road profile; HDPE sleeves for ditch and stream crossings.",
              "Marking: marker posts every ~200 m and at every crossing, valve and hydrant — showing asset type, size, material, pipe ID, depth and slope to the next marker.",
              "Anti-tamper kit: seal wires through register bonnet screws and flange bolts; locked bypass valves; meters at the curb/property line where inspectors can actually see them.",
              "Smart detection: ultrasonic meters with reverse-flow alarms catch illegal connections and meter-bypassing in real time (the Kigali deployment cut NRW by 10 points in 6 months).",
              "Sizing discipline: service line one size below the main, meter one size below the service line; size from fixture counts, not habit."
            ]
          },
          {
            "type": "callout",
            "label": "Why it matters",
            "text": "A service connection is the most-repeated construction detail in the network — thousands of them. Every shortcut (no sleeve, shallow cover, unsealed register) is multiplied a thousand times into tomorrow's leaks, road cuts and theft."
          },
          {
            "type": "example",
            "title": "Worked GWCL scenario — estimator's call at Adenta",
            "text": "A landlord in a GWCL district applies for a domestic NSC for a new house. He brings an approved site plan and building permit, and Form A is completed: name, Ghana Post address (e.g. GD-123-4567), purpose = domestic. The portal creates an assignment and the NSC Estimator inspects within 5 working days. On site the estimator measures the run from the nearest 100 mm DI main to the property boundary: it is 145 m. STOP — that exceeds the 120 m maximum. The correct decision is NOT to run a 145 m service; it is to recommend a MAINS EXTENSION so the take-off point sits within 120 m of the premises, then connect. Suppose after a short extension the run is 70 m. The estimator also notes an existing service tap 1.3 m from the proposed point — too close, so the new saddle is moved along the main to give the required 2 m clearance. The estimate goes to the regional office; the GIS officer confirms the mapping and the regional distribution manager approves on behalf of the regional chief manager. The invoice issues within 5 working days of the inspection; on payment, the crew has 10 working days to connect. Because the district has registered pre-qualified contractors, the contractor digs the 70 m trench to 0.45 m depth and lays the service line to the boundary, while authorised GWCL staff fix the saddle on the crown, install and drill the ferrule, set the stop cork, swan neck, safety valve and meter, fit 6 inch guard pipes, flush, leak-check, backfill, and advise the customer to open taps to flush the internal system before use. Every SOP number — 120 m, 2 m, 0.45 m, 5 days, 10 days — has just done its job.",
            "title2": ""
          },
          {
            "type": "exercise",
            "prompt": "An estimator taps a live 150 mm AC main for a new domestic service. To save trench length he places the new saddle only 0.6 m from an existing tapping point, and to 'save time' he drills the main FIRST and then slides the ferrule body over the spraying hole. Identify the THREE distinct SOP/first-principles violations and state the failure each one invites.",
            "answer": "(1) Spacing: 0.6 m is below the 2 m minimum from an existing tapping point. The overlapping stress fields of two close holes in a brittle AC main can let the ligament between them tear, risking a burst at the tap — exactly the failure 2 m spacing prevents. (2) Sequence: drilling the main before the ferrule is installed reverses the captured-hole logic. The ferrule is a valve that must surround the hole BEFORE it is made; drilling first opens an uncontrolled, pressurised wound spraying into the trench, floods the excavation, admits soil and bacteria into the main, and may make it impossible to seat the ferrule against the jet. (3) Contamination/method: working into an open, flooded, un-flushed hole means swarf and trench bacteria enter the main and the service with no flush sequence to remove them, violating the flush-before-use discipline (steps 11, 18, 19) and the disinfection logic the whole SOP protects. Correct practice: maintain 2 m, clamp the saddle, install the CLOSED ferrule, drill THROUGH it, re-seat the tongue, then build the service downstream and flush before the meter and before the customer uses water."
          }
        ],
        "sources": [
          {
            "title": "AWWA C800-21, Underground Service Line Valves and Fittings (corporation/curb stops, service saddles, meter setters, ½ in.–2 in. on 2 in.–12 in. mains; AWWA-taper threads)"
          },
          {
            "title": "AWWA M44, Distribution Valves: Selection, Installation, Field Testing and Maintenance, 2nd ed. (service-saddle and corporation-stop tapping practice, ≤2 in. direct taps)"
          },
          {
            "title": "AWWA C651-23, Disinfecting Water Mains (flush-to-waste, single-volume turnover, residual targets — the basis for flush-before-use on services)"
          },
          {
            "title": "AWWA C908, PVC Self-Tapping Saddle Tees for Use on PVC Pipe (saddle-tap requirements for plastic mains)"
          },
          {
            "title": "WHO, Guidelines for Drinking-water Quality, 4th ed. incorporating the 1st addendum (cross-connection/backflow and contamination control in distribution)"
          },
          {
            "title": "NotebookLM Deep Research synthesis — 29 imported sources",
            "note": "full Q&A in assets/gwcl-sop/research-notes.md"
          }
        ]
      },
      {
        "tier": 4,
        "title": "Connections & Mastery",
        "minutes": 10,
        "buildsOn": "Deep Dive",
        "recap": "You can now derive every NSC dimension from the force or contamination path it defeats, you can run the captured-hole live-tap sequence in the right order, and you can choose the correct execution path (contractor / GWCL staff / casual labour) for the site.",
        "teaser": "A service connection is never an island. The same saddle, the same flush, the same 2 m and 0.45 m show up in Bursts, Pipe Laying, Pressure Testing, Disinfection, Flushing, Valves & Hydrants and Metering. Let's wire the whole SOP together and lock it in with a pocket cheat-sheet and a mastery check.",
        "blocks": [
          {
            "type": "lead",
            "text": "Master the NSC and you have, in miniature, the entire water-distribution discipline: a hole in a pressurised pipe, sealed against force, cleansed against contamination, metered for revenue, and proven before it is buried."
          },
          {
            "type": "points",
            "title": "How the NSC threads into every other SOP section",
            "items": [
              "Bursts — a careless tap is a future burst. Two taps under the 2 m rule, an over-torqued saddle, or a buried un-checked joint all seed the very break the Bursts procedure later has to chase. Good NSC discipline is upstream burst prevention.",
              "Pipe Laying — the service line itself is a small pipe-laying job: trench to 0.45 m, correct bedding, jointing (yarn on threads, butt-fusion for PE), and backfill only after the leak check, exactly as for a main.",
              "Pressure Testing — the NSC's step-17 leak check IS a field pressure test in miniature: pressurise, watch the joint and run, rectify before burial. Same philosophy as proving a new main, scaled to one service.",
              "Disinfection — every breach of a clean main is a contamination risk. The NSC flushing steps (11, 18, 19) are the service-scale version of C651 disinfection; on larger or repaired connections the full disinfect-and-residual cycle applies.",
              "Flushing — the SOP flushes three times (service line at step 11, after connection at 18, internal plumbing at 19). This is the same flush-to-waste logic as mains flushing: push swarf, air and trench bacteria OUT before water reaches the customer.",
              "Valves & Hydrants — the stop cork and safety valve are the service's own isolation and protection valves; understanding gate/butterfly isolation upstream lets you depressurise safely for a larger tap or a repair.",
              "Metering — the meter set at steps 14–15, protected by guard pipes, is where the NSC becomes revenue. A clean, air-free, grit-free crown tap and a settling swan neck are what keep that meter accurate and non-revenue water low.",
              "New Service Connections (this section) — the unifying job: it borrows the trench from Pipe Laying, the proof from Pressure Testing, the cleanliness from Disinfection and Flushing, the isolation from Valves, and the revenue from Metering."
            ]
          },
          {
            "type": "diagram",
            "spec": {
              "type": "hierarchy",
              "title": "The NSC as the hub that touches every SOP discipline",
              "root": {
                "label": "New Service Connection"
              },
              "children": [
                {
                  "label": "Pipe Laying",
                  "sub": "trench 0.45 m, bedding, jointing, backfill last"
                },
                {
                  "label": "Pressure Testing",
                  "sub": "step-17 leak check before burial"
                },
                {
                  "label": "Disinfection",
                  "sub": "breach of clean main → re-cleanse"
                },
                {
                  "label": "Flushing",
                  "sub": "flush swarf/air/bacteria out (steps 11,18,19)"
                },
                {
                  "label": "Valves & Hydrants",
                  "sub": "stop cork + safety valve = service isolation"
                },
                {
                  "label": "Metering",
                  "sub": "guard-protected meter = revenue point"
                },
                {
                  "label": "Bursts",
                  "sub": "good tap discipline = burst prevention"
                }
              ],
              "caption": "Learn one section deeply and the others light up — the NSC is the natural hub because it uses a piece of each."
            }
          },
          {
            "type": "callout",
            "label": "Pocket cheat-sheet — GWCL NSC at a glance",
            "text": "NUMBERS: max NSC length 120 m (else extend the main) • min cover 0.45 m / 18 in • min 2 m from existing tap • inspect within 5 working days of Form A • invoice within 5 working days of inspection • connect within 10 working days of payment. SEQUENCE (live tap): clamp SADDLE on crown → install CLOSED ferrule (yarn on male thread) → withdraw tongue & DRILL through ferrule → re-seat tongue & LOCK → male coupling → couple to service line → OPEN ferrule & flush → STOP CORK → swan neck → SAFETY VALVE + METER → 6 in guard pipes + caps → join internal pipe → LEAK-CHECK → BACKFILL → advise customer to flush internal system. PAPER: approved site plan + valid building permit → Form A → portal assignment → estimator inspection → GIS mapping confirm → regional distribution manager approval → invoice → payment → connect. INVARIANT: tapping the live main and setting the meter are ALWAYS authorised GWCL staff; only digging/laying may be delegated. ROAD CROSSING: customer obtains DUR permit; district may facilitate."
          },
          {
            "type": "exercise",
            "prompt": "A customer's premises sits 200 m from the nearest GWCL main, across a public road. Walk through, in order, the high-level decisions and approvals from application to a connected, metered, flushed service — and name the two external/regulatory hurdles you must clear.",
            "answer": "Application: customer applies at the district office with approved site plan + valid building permit; GWCL completes Form A and the portal creates an NSC Estimator assignment. Length check: 200 m exceeds the 120 m maximum, so the first decision is a MAINS EXTENSION to bring the take-off within 120 m of the boundary (hurdle 1 — network capacity/extension). Estimator inspects within 5 working days, GIS confirms mapping, regional distribution manager approves on behalf of the regional chief manager. Invoice within 5 working days of inspection; connect within 10 working days of payment. Because the service crosses a public road, the customer must obtain a DUR road-crossing permit, which the district may facilitate (hurdle 2 — DUR permit). Execution: choose the path (contractor / GWCL staff / casual labour), trench to 0.45 m, expose and clean the main, fit saddle on crown, install and drill ferrule, build stop cork → swan neck → safety valve → meter → guard pipes, flush, leak-check, backfill, and advise the customer to flush internal plumbing before use."
          },
          {
            "type": "exercise",
            "prompt": "Your apprentice asks: 'Bursts, Pressure Testing and the NSC leak check feel like three different topics — why do you keep saying they're the same idea?' Give the one-sentence first-principles answer, then the practical link.",
            "answer": "First principles: all three are about a pressurised pipe wall either holding or failing against an internal load — a burst is an unplanned failure of that wall, a pressure test is a deliberate, controlled load applied to PROVE the wall before service, and the NSC step-17 leak check is exactly that proof scaled to a single service joint. Practical link: if you always pressure-prove the joint and watch it hold BEFORE you backfill (NSC step 17 / pressure-testing discipline), you catch the weak tap while it is cheap and exposed — which is precisely how you prevent it becoming the buried burst the Bursts procedure would otherwise have to dig up under a road."
          },
          {
            "type": "callout",
            "label": "Mastery check",
            "text": "You have mastered New Service Connections when you can stand at a trench and, without the manual, (1) state from memory the three numbers 120 m / 0.45 m / 2 m and the force or contamination path each defeats, (2) run the captured-hole tap sequence in the correct order and explain why reversing the saddle-then-ferrule-then-drill steps opens an uncontrolled wound, (3) pick the right execution path while protecting the invariant that only GWCL staff tap the main and set the meter, and (4) point to where the NSC borrows from Pipe Laying, Pressure Testing, Disinfection, Flushing, Valves and Metering — and where a sloppy connection would resurface as a burst. If you can teach that to your apprentice at the trench wall, you own this section."
          }
        ],
        "sources": []
      }
    ]
  }
]
});
