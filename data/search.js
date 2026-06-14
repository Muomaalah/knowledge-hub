/* Keyword search index over ALL study content. Builds an inverted index from
   window.STUDY_DATA on first use, then search(query) returns ranked, deep-linkable
   hits across subjects, resources, sections, every digest layer, supporting quotes,
   worked scenarios and flashcards. Plain JS (loaded after every resource file). */
(function () {
  var STOP = new Set(("a an the of to in on for and or is are be by with as at from that this it its into "
    + "within under over not no any each shall may must where which who whom what when than then so such "
    + "their they them you your our we i he she his her if but per via etc").split(" "));

  function tokenize(s) {
    if (!s) return [];
    return String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9 ]+/g, " ").split(/\s+/)
      .filter(function (w) { return w.length >= 2 && !STOP.has(w); });
  }

  function blockText(b) {
    switch (b.type) {
      case "lead": case "p": case "h": return b.text || "";
      case "points": case "steps": return (b.title || "") + " " + (b.items || []).join(" ");
      case "callout": return (b.label || "") + " " + (b.text || "");
      case "example": return (b.title || "") + " " + (b.text || "");
      case "exercise": return (b.prompt || "") + " " + (b.answer || "");
      case "cite": return (b.quote || "") + " " + (b.ref || "") + " " + (b.note || "");
      case "statute": return (b.quote || "") + " " + (b.ref || "") + " " + (b.plain || b.breakdown || "");
      case "table": return (b.title || "") + " " + (b.columns || []).join(" ") + " "
        + (b.rows || []).map(function (r) { return (r || []).join(" "); }).join(" ");
      case "diagram": return b.spec ? ((b.spec.title || "") + " " + (b.spec.caption || "")) : "";
      default: return b.text || "";
    }
  }

  var records = null, postings = null;

  function build() {
    records = []; postings = new Map();
    function add(rec) {
      rec.id = records.length; records.push(rec);
      var tf = Object.create(null), toks = tokenize(rec.text);
      for (var i = 0; i < toks.length; i++) tf[toks[i]] = (tf[toks[i]] || 0) + 1;
      for (var tk in tf) {
        var arr = postings.get(tk); if (!arr) { arr = []; postings.set(tk, arr); }
        arr.push([rec.id, tf[tk]]);
      }
    }
    (window.STUDY_DATA.subjects || []).forEach(function (sub) {
      (sub.resources || []).forEach(function (res) {
        (res.sections || []).forEach(function (sec) {
          var loc = {
            subjectId: sub.id, subjectName: sub.name, accent: sub.accent || "#0E6E6B",
            resourceId: res.id, resourceTitle: res.title, sectionId: sec.id, sectionName: sec.name
          };
          add(Object.assign({ kind: "section", title: sec.name, snippet: sec.summary || "",
            text: sec.name + " " + (sec.summary || "") }, loc));
          (sec.digests || []).forEach(function (L) {
            var parts = [];
            (L.blocks || []).forEach(function (b) {
              var bt = blockText(b); if (bt) parts.push(bt);
              if (b.type === "cite" && b.quote)
                add(Object.assign({ kind: "quote", tier: L.tier, layerTitle: L.title,
                  title: b.ref || "Quote", snippet: b.quote, text: b.quote + " " + (b.ref || "") }, loc));
              else if (b.type === "example")
                add(Object.assign({ kind: "scenario", tier: L.tier, layerTitle: L.title,
                  title: b.title || "Scenario", snippet: b.text || "", text: (b.title || "") + " " + (b.text || "") }, loc));
            });
            var prose = parts.join(" ");
            add(Object.assign({ kind: "layer", tier: L.tier, layerTitle: L.title,
              title: L.title || ("Layer " + L.tier), snippet: prose.slice(0, 280),
              text: (L.title || "") + " " + prose }, loc));
          });
          (sec.cards || []).forEach(function (c) {
            add(Object.assign({ kind: "card", title: c.q, snippet: c.a, text: c.q + " " + c.a }, loc));
          });
        });
      });
    });
    return records;
  }
  function ensure() { if (!records) build(); return records; }

  // field weights: titles/short units rank above long passages
  var KW = { section: 5, quote: 3.2, scenario: 3, card: 2.6, layer: 1.5 };

  function search(query, limit) {
    ensure(); limit = limit || 40;
    var qToks = tokenize(query); if (!qToks.length) return [];
    var prefix = qToks[qToks.length - 1];           // live-search: last token matches by prefix
    var full = qToks.slice(0, -1);

    var score = new Map();
    function bump(id, v) { score.set(id, (score.get(id) || 0) + v); }
    full.forEach(function (tk) {
      var arr = postings.get(tk); if (arr) for (var i = 0; i < arr.length; i++) bump(arr[i][0], arr[i][1]);
    });
    // prefix (last) token: match every vocabulary term starting with it — ONE pass that
    // both scores and records which ids satisfy the prefix (so it can join the AND gate).
    var prefHits = new Set(), exact = postings.get(prefix);
    if (exact) for (var i = 0; i < exact.length; i++) { bump(exact[i][0], exact[i][1] * 1.5); prefHits.add(exact[i][0]); }
    postings.forEach(function (arr, tk) {
      if (tk !== prefix && tk.indexOf(prefix) === 0)
        for (var j = 0; j < arr.length; j++) { bump(arr[j][0], arr[j][1] * 0.8); prefHits.add(arr[j][0]); }
    });

    // AND constraint: every FULL token AND the prefix must be present in the record
    var must = full.map(function (tk) {
      var s = new Set(), arr = postings.get(tk);
      if (arr) for (var i = 0; i < arr.length; i++) s.add(arr[i][0]);
      return s;
    });
    var ql = String(query).toLowerCase().trim(), out = [];
    score.forEach(function (sc, id) {
      if (!prefHits.has(id)) return;
      for (var i = 0; i < must.length; i++) if (!must[i].has(id)) return;
      var rec = records[id], w = KW[rec.kind] || 1, s = sc * w;
      if (rec.title && rec.title.toLowerCase().indexOf(ql) >= 0) s += 10 * w;   // phrase-in-title boost
      out.push({ rec: rec, s: s });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, limit).map(function (o) { return o.rec; });
  }

  window.SEARCH = {
    search: search, build: build, ensureBuilt: ensure, tokenize: tokenize,
    stats: function () { ensure(); return { records: records.length, terms: postings.size }; }
  };
})();
