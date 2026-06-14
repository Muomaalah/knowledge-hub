/* Section-level slide decks for the PFM infrastructure resource. */
(function () {
  var A = {
  "pfm-foundations": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/pfm/sections/pfm-foundations/slides.pdf"
    }
  ],
  "pfm-actors": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/pfm/sections/pfm-actors/slides.pdf"
    }
  ],
  "pfm-lifecycle": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/pfm/sections/pfm-lifecycle/slides.pdf"
    }
  ],
  "pfm-appraisal": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/pfm/sections/pfm-appraisal/slides.pdf"
    }
  ],
  "pfm-delivery": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/pfm/sections/pfm-delivery/slides.pdf"
    }
  ],
  "pfm-operation": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/pfm/sections/pfm-operation/slides.pdf"
    }
  ],
  "pfm-commitment": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/pfm/sections/pfm-commitment/slides.pdf"
    }
  ],
  "pfm-accountability": [
    {
      "kind": "slides",
      "icon": "grid",
      "label": "Slide deck",
      "note": "Lecture walkthrough (PDF)",
      "href": "assets/pfm/sections/pfm-accountability/slides.pdf"
    }
  ]
};
  try {
    var sub = window.STUDY_DATA.subjects.find(function (s) { return s.id === "pfm"; });
    var res = sub && (sub.resources || []).find(function (r) { return r.id === "pfm-infra"; });
    if (res) res.sections.forEach(function (sec) { if (A[sec.id]) sec.assets = A[sec.id]; });
  } catch (e) {}
})();
