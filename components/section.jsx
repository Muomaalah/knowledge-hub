/* SectionView — header + the layered digest stack for one section. Owns layer
   unlocking (persisted + XP), text-to-speech, and the reinforce hooks. */
const { useState: useStateS, useEffect: useEffectS, useRef: useRefS } = React;

/* Deep-link from search: scroll to the first block that contains the query (within
   the matched layer if a tier was given) and flash it so the keyword is obvious. */
function scrollToKeyword(query, tier) {
  let scope = document.querySelector(".section-stage") || document;
  if (tier) { const ly = document.querySelector(".digest-layer.tier-" + tier); if (ly) scope = ly; }
  const toks = window.SEARCH ? window.SEARCH.tokenize(query) : (String(query || "").toLowerCase().match(/[a-z0-9]{2,}/g) || []);
  let target = null;
  if (toks.length) {
    const cands = scope.querySelectorAll(".dlead,.dpara,.dblock-h,.dpoints li,.dsteps li,.citeq,.dexample,.dcallout,.exercise,.statute-clause,.dtable td,.dtable th");
    let anyMatch = null;
    for (let i = 0; i < cands.length; i++) {
      const tx = (cands[i].innerText || "").toLowerCase();
      if (toks.every(tk => tx.indexOf(tk) >= 0)) { target = cands[i]; break; }   // prefer ALL terms
      if (!anyMatch && toks.some(tk => tx.indexOf(tk) >= 0)) anyMatch = cands[i]; // else first with ANY
    }
    if (!target) target = anyMatch;
  }
  if (!target) target = (scope !== document) ? scope : (tier ? document.querySelector(".digest-layer.tier-" + tier) : null);
  if (!target) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  target.classList.add("kw-flash");
  setTimeout(() => target.classList.remove("kw-flash"), 2600);
}

function SectionView({ subject, resource, section, state, go, onProgress, focus }) {
  const gid = sectionGid(subject.id, section.id);
  const layers = section.digests || [];
  const accentVars = { "--accent": subject.accent, "--accent-soft": subject.accentSoft };

  const [unlocked, setUnlocked] = useStateS(() =>
    Math.min(layers.length || 1, Math.max(layers.length ? 1 : 0, GAMIFY.unlockedCount(gid))));
  const [speakingLayer, setSpeakingLayer] = useStateS(null);
  const [viewing, setViewing] = useStateS(null);

  // record that layer 1 is open (free), without XP
  useEffectS(() => { if (layers.length) GAMIFY.setUnlocked(gid, Math.max(1, GAMIFY.unlockedCount(gid))); }, []);
  // stop any speech when leaving the section
  useEffectS(() => () => { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} }, []);

  // Deep-link from search: reveal up to the matched layer, then scroll to the keyword.
  useEffectS(() => {
    if (!focus || !focus.q || !layers.length) return;
    const upto = focus.tier ? Math.min(layers.length, focus.tier) : layers.length;
    setUnlocked(u => {
      const nu = Math.max(u, upto);
      if (nu > GAMIFY.unlockedCount(gid)) GAMIFY.setUnlocked(gid, nu);   // reveal, no XP
      return nu;
    });
    const id = setTimeout(() => scrollToKeyword(focus.q, focus.tier), 360);
    return () => clearTimeout(id);
  }, []);   // SectionView remounts per navigation (keyed by route), so once-on-mount is correct

  const cards = sectionCards(subject, section);
  const sc = SRS.stats(state, cards);

  function unlock(n) {
    setUnlocked(n);
    GAMIFY.setUnlocked(gid, n);
    GAMIFY.addXP(15, "digest");
    SRS.markStudiedToday();
    onProgress && onProgress();
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }), 60);
  }

  function speak(idx, text) {
    const synth = window.speechSynthesis;
    if (!synth) { return; }
    if (speakingLayer === idx) { synth.cancel(); setSpeakingLayer(null); return; }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.0; u.pitch = 1.0;
    u.onend = () => setSpeakingLayer(s => (s === idx ? null : s));
    u.onerror = () => setSpeakingLayer(null);
    setSpeakingLayer(idx);
    synth.speak(u);
  }

  function reinforce() {
    go({ name: "quiz", subjectId: subject.id, resourceId: resource.id, sectionId: section.id });
  }

  return (
    <div className="wrap fade" style={accentVars}>
      <button className="backlink" onClick={() => go({ name: "resource", subjectId: subject.id, resourceId: resource.id })}>
        <Icon name="arrowL" size={16} /> {resource.title}
      </button>
      <div className="section-stage">
        <div className="sec-hero">
          <div className="eyebrow">{subject.name} · {resource.title}</div>
          <h1>{section.name}</h1>
          {section.summary && <p className="lede">{section.summary}</p>}
          <div className="sec-toolbar">
            <button className="btn primary" onClick={() => go({ name: "review", scope: "topic", subjectId: subject.id, resourceId: resource.id, sectionId: section.id })}>
              <Icon name="cards" size={16} /> Study {sc.due + sc.new > 0 ? `${sc.due + sc.new} cards` : "flashcards"}
            </button>
            <button className="btn ghost" onClick={reinforce}><Icon name="target" size={16} /> Quiz me</button>
            <span className="pill-stat"><Icon name="layers" size={15} /> <b>{Math.min(unlocked, layers.length)}</b>/{layers.length} layers</span>
            <span className="pill-stat"><Icon name="cards" size={15} /> {cards.length} cards</span>
          </div>
          {(section.assets || []).length > 0 && (
            <div className="asset-row-wrap" style={{ marginTop: 18 }}>
              {section.assets.map((a, i) => (
                <button key={i} className="asset-chip" onClick={() => setViewing(a)}>
                  <span className="ac-ico"><Icon name={a.icon || "grid"} size={17} /></span>
                  <span className="ac-t"><b>{a.label}</b>{a.note && <span>{a.note}</span>}</span>
                  <Icon name="eye" size={15} style={{ color: "var(--ink-faint)" }} />
                </button>
              ))}
            </div>
          )}
          {viewing && <AssetViewer asset={viewing} onClose={() => setViewing(null)} />}
        </div>

        <DigestStack subject={subject} section={section}
          unlocked={Math.min(unlocked, layers.length)} onUnlock={unlock}
          speakingLayer={speakingLayer} onSpeak={speak} onReinforce={reinforce} />
      </div>
    </div>
  );
}

window.SectionView = SectionView;
