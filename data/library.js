/* Library — defines the subject "folders" and a registration API that each
   resource file calls. A *resource* is a document/source that Claude has
   distilled section-by-section into layered digests. Resource files live in
   data/resources/*.js and self-register here.

   Load order (see index.html): library.js  →  data/resources/*.js  →  components.

   Data shape
   ----------
   subject  { id, name, tag, accent, accentSoft, glyph, blurb, resources:[], maps?:[] }
   resource { id, title, author?, kind, sourceMeta, blurb, sections:[ section ] }
   section  { id, name, summary, diagrams:[ diagramSpec ], digests:[ layer ], cards:[ {q,a} ] }
   layer    { tier:1..4, title, minutes, buildsOn|null, recap|null, blocks:[ block ], sources:[ src ] }
   block    { type:"lead"|"p"|"points"|"steps"|"callout"|"example"|"exercise"|"diagram"|"sources", ... }
   src      { title, author?, note? }
*/
window.STUDY_DATA = window.STUDY_DATA || { subjects: [] };

(function () {
  const subjects = [
    {
      id: "water", name: "Water Distribution", tag: "Field Operations",
      accent: "#0E6E6B", accentSoft: "#E2EFEE", glyph: "drop",
      blurb: "Field operations for a treated-water network: finding and repairing failures, laying mains, controlling flow, and keeping water potable to the tap.",
      resources: [],
      maps: [
        { id: "burst-flow", title: "Burst response — dependency flow",
          nodes: [
            { id: "map", label: "Map & isolate", x: 12, y: 18 },
            { id: "mob", label: "Mobilise", x: 40, y: 10 },
            { id: "detect", label: "Detect / inspect", x: 68, y: 16 },
            { id: "notify", label: "Notify customers", x: 86, y: 40 },
            { id: "prep", label: "Site prep & dewater", x: 60, y: 50 },
            { id: "repair", label: "Repair (by material)", x: 34, y: 56 },
            { id: "test", label: "Pressure test", x: 50, y: 80 },
            { id: "done", label: "Disinfect & restore", x: 80, y: 78 }
          ],
          links: [["map","mob"],["mob","detect"],["detect","notify"],["detect","prep"],["prep","repair"],["repair","test"],["test","done"],["notify","done"]] }
      ]
    },
    {
      id: "contracts", name: "Contract Management", tag: "Commercial",
      accent: "#7A4FB5", accentSoft: "#ECE6F5", glyph: "doc",
      blurb: "Turning an agreement on paper into delivered value: allocating risk, administering obligations, and resolving change without losing the relationship.",
      resources: []
    },
    {
      id: "pm", name: "Project Management", tag: "Delivery",
      accent: "#C2671C", accentSoft: "#F6E9DC", glyph: "grid",
      blurb: "Delivering a defined outcome within constraints: balancing scope, time and cost while managing risk and people.",
      resources: []
    },
    {
      id: "leadership", name: "Leadership", tag: "People",
      accent: "#1F5FA8", accentSoft: "#E1ECF7", glyph: "spark",
      blurb: "Creating the conditions for a group to achieve more together than apart: clarity, trust and accountability.",
      resources: []
    },
    {
      id: "procurement", name: "Procurement", tag: "Law & Process",
      accent: "#8C6D1F", accentSoft: "#F4EDD8", glyph: "scale",
      blurb: "Spending public money lawfully and well: Ghana's Public Procurement Act, the procedures it mandates, the thresholds that route every contract, and the financial controls behind each commitment.",
      resources: []
    },
    {
      id: "pfm", name: "Public Financial Management", tag: "Public Finance",
      accent: "#34406B", accentSoft: "#E8EAF4", glyph: "bank",
      blurb: "How Ghana funds and manages public infrastructure: the PFM Act and its public-investment rules — appraising, selecting, budgeting, building, maintaining and accounting for capital projects, and the commitment controls behind every cedi.",
      resources: []
    }
  ];

  window.STUDY_DATA.subjects = subjects;

  // Each resource file calls this to attach itself to a subject folder.
  window.registerResource = function (subjectId, resource) {
    const s = subjects.find(x => x.id === subjectId);
    if (!s) { console.warn("registerResource: unknown subject", subjectId); return; }
    // de-dupe on hot reloads
    s.resources = s.resources.filter(r => r.id !== resource.id);
    s.resources.push(resource);
  };
})();
