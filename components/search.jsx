/* Global keyword search overlay. Opens with the topbar button, "/" or Cmd/Ctrl-K.
   Queries window.SEARCH (inverted index) and deep-links each hit to its section. */
const { useState: useStateS, useEffect: useEffectS, useRef: useRefS } = React;

const KIND_LABEL = { section: "Section", quote: "Quote", scenario: "Scenario", card: "Flashcard", layer: "Passage" };

function escHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}
function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function qTokens(q) {
  return (window.SEARCH ? window.SEARCH.tokenize(q) : (q.toLowerCase().match(/[a-z0-9]{2,}/g) || []));
}
function highlight(text, toks) {
  var safe = escHtml(text);
  if (!toks.length) return { __html: safe };
  // unique, longest-first so prefixes don't pre-empt longer matches
  var uniq = toks.slice().sort(function (a, b) { return b.length - a.length; });
  var re = new RegExp("(" + uniq.map(reEsc).join("|") + ")", "gi");
  return { __html: safe.replace(re, "<mark>$1</mark>") };
}
function snippet(text, toks) {
  text = String(text || "");
  var lc = text.toLowerCase(), pos = -1;
  for (var i = 0; i < toks.length; i++) { var p = lc.indexOf(toks[i]); if (p >= 0 && (pos < 0 || p < pos)) pos = p; }
  var start = pos > 90 ? pos - 70 : 0;
  var slice = text.slice(start, start + 230).trim();
  if (start > 0) slice = "… " + slice;
  if (start + 230 < text.length) slice = slice + " …";
  return highlight(slice, toks);
}
function shorten(s, n) { s = s || ""; return s.length > n ? s.slice(0, n - 1).trim() + "…" : s; }

function MarrowSearch({ open, onClose, go }) {
  const [q, setQ] = useStateS("");
  const [results, setResults] = useStateS([]);
  const [active, setActive] = useStateS(0);
  const inputRef = useRefS(null);
  const listRef = useRefS(null);

  useEffectS(() => {
    if (!open) { setQ(""); setResults([]); setActive(0); return; }
    const prev = document.activeElement;                       // restore focus to the trigger on close
    const id = setTimeout(() => inputRef.current && inputRef.current.focus(), 30);
    return () => { clearTimeout(id); if (prev && prev.focus) { try { prev.focus(); } catch (e) {} } };
  }, [open]);

  useEffectS(() => {                                            // debounced query → results
    if (!q.trim() || !window.SEARCH) { setResults([]); setActive(0); return; }
    const id = setTimeout(() => { setResults(window.SEARCH.search(q, 40)); setActive(0); }, 90);
    return () => clearTimeout(id);
  }, [q]);

  useEffectS(() => {
    if (!listRef.current) return;
    const el = listRef.current.querySelector(".search-hit.active");
    if (el) el.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;
  const toks = qTokens(q);

  function openRec(rec) {
    go({ name: "section", subjectId: rec.subjectId, resourceId: rec.resourceId, sectionId: rec.sectionId,
         focus: { tier: rec.tier || null, q: q } });
    onClose();
  }
  function onKey(e) {
    if (e.key === "Escape") { e.preventDefault(); onClose(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => Math.min(results.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => Math.max(0, a - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); if (results[active]) openRec(results[active]); }
  }

  const stats = window.SEARCH ? window.SEARCH.stats() : { records: 0, terms: 0 };

  return (
    <div className="search-overlay" onMouseDown={(e) => { if (e.target.classList.contains("search-overlay")) onClose(); }}>
      <div className="search-panel" role="dialog" aria-modal="true" aria-label="Search the library" onKeyDown={onKey}>
        <div className="search-head">
          <Icon name="search" size={19} />
          <input ref={inputRef} className="search-input" value={q} onChange={e => setQ(e.target.value)} spellCheck={false}
            role="combobox" aria-expanded={results.length > 0} aria-controls="search-listbox" aria-autocomplete="list"
            aria-activedescendant={results[active] ? ("search-hit-" + results[active].id) : undefined}
            placeholder="Search every subject, section, quote, scenario & card…" />
          <button className="search-esc" onClick={onClose}>esc</button>
        </div>
        <div className="search-results" id="search-listbox" role="listbox" ref={listRef}>
          {(!q.trim() || toks.length === 0) && (
            <div className="search-hint">
              <p>Type a keyword to search <b>{stats.records.toLocaleString()}</b> passages across the whole library.</p>
              <div className="search-chips">
                {["commitment authorisation", "single source", "feasibility study", "tender security",
                  "conflict of interest", "margin of preference", "multi-year", "Seal of Quality"].map(s => (
                  <button key={s} className="search-chip" onClick={() => setQ(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}
          {q.trim() && toks.length > 0 && results.length === 0 && <div className="search-empty">No matches for “{q}”.</div>}
          {results.map((rec, i) => (
            <div key={rec.id} id={"search-hit-" + rec.id} role="option" aria-selected={i === active}
              className={"search-hit" + (i === active ? " active" : "")}
              onMouseEnter={() => setActive(i)} onClick={() => openRec(rec)}>
              <span className={"search-kind k-" + rec.kind}>{KIND_LABEL[rec.kind] || rec.kind}</span>
              <div className="search-hit-body">
                <div className="search-hit-title" dangerouslySetInnerHTML={highlight(shorten(rec.title, 140), toks)} />
                <div className="search-hit-crumb">
                  <span className="dot" style={{ background: rec.accent }} />
                  {rec.subjectName} <span className="sep">›</span> {shorten(rec.resourceTitle, 34)} <span className="sep">›</span> {rec.sectionName}
                  {rec.layerTitle ? <React.Fragment> <span className="sep">›</span> {rec.layerTitle}</React.Fragment> : null}
                </div>
                {rec.snippet ? <div className="search-hit-snip" dangerouslySetInnerHTML={snippet(rec.snippet, toks)} /> : null}
              </div>
            </div>
          ))}
        </div>
        {results.length > 0 && (
          <div className="search-foot"><b>{results.length}</b> result{results.length !== 1 ? "s" : ""}
            <span className="search-foot-keys"><kbd>↑</kbd><kbd>↓</kbd> move <kbd>↵</kbd> open <kbd>esc</kbd> close</span></div>
        )}
      </div>
    </div>
  );
}
window.MarrowSearch = MarrowSearch;
