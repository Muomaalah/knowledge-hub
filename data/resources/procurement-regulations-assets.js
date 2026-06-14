/* Section-level slide decks for the Regulations resource (built from its content). */
(function () {
  var A = {
  "reg-overview": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-overview/slides.pdf"
    }
  ],
  "reg-governance": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-governance/slides.pdf"
    }
  ],
  "reg-machinery": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-machinery/slides.pdf"
    }
  ],
  "reg-planning": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-planning/slides.pdf"
    }
  ],
  "reg-methods": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-methods/slides.pdf"
    }
  ],
  "reg-process": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-process/slides.pdf"
    }
  ],
  "reg-evaluation": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-evaluation/slides.pdf"
    }
  ],
  "reg-consultancy": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-consultancy/slides.pdf"
    }
  ],
  "reg-review": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-review/slides.pdf"
    }
  ],
  "reg-thresholds": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-thresholds/slides.pdf"
    }
  ],
  "reg-forms": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/ppa/reg-sections/reg-forms/slides.pdf"
    }
  ]
};
  try {
    var sub = window.STUDY_DATA.subjects.find(function (s) { return s.id === "procurement"; });
    var res = sub && (sub.resources || []).find(function (r) { return r.id === "ppa-regulations"; });
    if (res) res.sections.forEach(function (sec) { if (A[sec.id]) sec.assets = A[sec.id]; });
  } catch (e) {}
})();
