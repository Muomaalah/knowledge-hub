/* Root app — routing (Subject → Resource → Section), persistent SRS state, topbar. */
const { useState: useStateA, useEffect: useEffectA, useCallback } = React;

// Tweak preferences persist locally so theme / reading / pace survive refreshes.
const TWEAKS_KEY = "study_tweaks_v1";
function loadTweaks() {
  try { return { ...window.TWEAK_DEFAULTS, ...(JSON.parse(localStorage.getItem(TWEAKS_KEY)) || {}) }; }
  catch (e) { return window.TWEAK_DEFAULTS; }
}

function findSectionIn(sub, resourceId, sectionId) {
  if (!sub) return { resource: null, section: null };
  const rs = sub.resources || [];
  if (resourceId) {
    const r = rs.find(x => x.id === resourceId);
    return { resource: r || null, section: r ? (r.sections || []).find(x => x.id === sectionId) || null : null };
  }
  for (const r of rs) {
    const s = (r.sections || []).find(x => x.id === sectionId);
    if (s) return { resource: r, section: s };
  }
  return { resource: null, section: null };
}

function App() {
  const [route, setRoute] = useStateA({ name: "home" });
  const [state, setState] = useStateA(() => SRS.load());
  const [streak, setStreak] = useStateA(() => SRS.streak());
  const [analyticsTick, setAnalyticsTick] = useStateA(0);
  const [xpTick, setXpTick] = useStateA(0);
  const [searchOpen, setSearchOpen] = useStateA(false);
  const [authed, setAuthed] = useStateA(() => (window.AUTH ? window.AUTH.isAuthed() : true));
  const [t, setTweak] = useTweaks(loadTweaks());

  useEffectA(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", t.theme);
    root.style.setProperty("--read-scale", t.readScale);
    root.style.setProperty("--serif", window.SERIF_STACKS[t.serif] || window.SERIF_STACKS.Newsreader);
    try { localStorage.setItem(TWEAKS_KEY, JSON.stringify(t)); } catch (e) {}
  }, [t.theme, t.readScale, t.serif, t.newPerDay]);

  // live XP / streak refresh when a digest is unlocked or quiz answered
  useEffectA(() => {
    const onXp = () => { setXpTick(n => n + 1); setStreak(SRS.streak()); };
    window.addEventListener("xpchange", onXp);
    return () => window.removeEventListener("xpchange", onXp);
  }, []);

  // global search shortcuts: "/" anywhere, Cmd/Ctrl-K to toggle, Esc to close from anywhere
  useEffectA(() => {
    const onKey = (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const typing = /^(input|textarea|select)$/i.test(tag) || (e.target && e.target.isContentEditable);
      if (e.key === "Escape" && searchOpen) { setSearchOpen(false); return; }
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setSearchOpen(o => !o); }
      else if (e.key === "/" && !typing && !searchOpen) { e.preventDefault(); setSearchOpen(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const newLimit = t.newPerDay;

  const go = useCallback((r) => { setRoute(r); window.scrollTo({ top: 0, behavior: "auto" }); }, []);

  const handleGrade = useCallback((id, g) => {
    setState(prev => { const next = { ...prev }; SRS.review(next, id, g); return { ...next }; });
    SRS.markStudiedToday();
    GAMIFY.addXP(4, "flashcard");
    setStreak(SRS.streak());
  }, []);

  const bumpAnalytics = useCallback(() => { setAnalyticsTick(n => n + 1); setStreak(SRS.streak()); }, []);
  const onProgress = useCallback(() => { setStreak(SRS.streak()); setXpTick(n => n + 1); }, []);

  const subjects = window.STUDY_DATA.subjects;
  const sub = route.subjectId ? subjects.find(s => s.id === route.subjectId) : null;
  const { resource, section } = sub ? findSectionIn(sub, route.resourceId, route.sectionId) : { resource: null, section: null };
  const resourceOnly = (sub && route.resourceId && !section)
    ? (sub.resources || []).find(r => r.id === route.resourceId) || null : resource;

  // breadcrumbs
  let crumbs = [];
  if (route.name === "progress") crumbs.push({ label: "Progress" });
  if (sub) crumbs.push({ label: sub.name, to: { name: "subject", subjectId: sub.id } });
  if (resourceOnly && ["resource", "section", "review", "quiz"].includes(route.name))
    crumbs.push({ label: resourceOnly.title, to: { name: "resource", subjectId: sub.id, resourceId: resourceOnly.id } });
  if (section && route.name === "section") crumbs.push({ label: section.name });
  if (route.name === "review") crumbs.push({ label: "Review" });
  if (route.name === "quiz") crumbs.push({ label: "Quiz" });

  let body;
  if (route.name === "home") {
    body = <Dashboard state={state} go={go} streak={streak} newLimit={newLimit} />;
  } else if (route.name === "subject") {
    body = <SubjectView subject={sub} state={state} go={go} />;
  } else if (route.name === "resource") {
    body = <ResourceView subject={sub} resource={resourceOnly} state={state} go={go} />;
  } else if (route.name === "section") {
    body = <SectionView key={JSON.stringify(route)} subject={sub} resource={resource} section={section} state={state} go={go} onProgress={onProgress} focus={route.focus} />;
  } else if (route.name === "review") {
    let cards, title, subjectForReview = null, backTo;
    if (route.scope === "all") { cards = allCards(); title = "Daily review"; backTo = { name: "home" }; }
    else if (route.scope === "subject") { cards = subjectCards(sub); subjectForReview = sub; title = sub.name; backTo = { name: "subject", subjectId: sub.id }; }
    else if (route.scope === "resource") { cards = resourceCards(sub, resourceOnly); subjectForReview = sub; title = resourceOnly.title; backTo = { name: "resource", subjectId: sub.id, resourceId: resourceOnly.id }; }
    else { cards = sectionCards(sub, section); subjectForReview = sub; title = section.name; backTo = { name: "section", subjectId: sub.id, resourceId: resource.id, sectionId: section.id }; }
    body = <ReviewSession key={JSON.stringify(route)} cards={cards} subject={subjectForReview} title={title}
              state={state} onGrade={handleGrade} go={go} backTo={backTo} newLimit={newLimit} />;
  } else if (route.name === "quiz") {
    let cards, topicLike = null, backTo;
    if (section) { cards = sectionCards(sub, section); topicLike = section; backTo = { name: "section", subjectId: sub.id, resourceId: resource.id, sectionId: section.id }; }
    else if (resourceOnly) { cards = resourceCards(sub, resourceOnly); backTo = { name: "resource", subjectId: sub.id, resourceId: resourceOnly.id }; }
    else { cards = subjectCards(sub); backTo = { name: "subject", subjectId: sub.id }; }
    body = <Quiz key={JSON.stringify(route)} subject={sub} topic={topicLike} cards={cards}
              distractorScope={subjectCards(sub)} backTo={backTo} go={go} onUpdated={bumpAnalytics} />;
  } else if (route.name === "progress") {
    body = <Progress go={go} tick={analyticsTick} />;
  }

  const totals = SRS.stats(state, allCards());

  if (!authed) return <LoginGate onSuccess={() => setAuthed(true)} />;

  return (
    <div className="app">
      <div className="topbar">
        <div className="topbar-inner">
          <div className="brand" onClick={() => go({ name: "home" })}>
            <div className="brand-mark"><Icon name="layers" size={19} /></div>
            <div>
              <div className="brand-name">Knowledge Hub</div>
              <div className="brand-sub">GWCL</div>
            </div>
          </div>
          {crumbs.length > 0 && (
            <div className="crumbs">
              <span className="sep">/</span>
              {crumbs.map((c, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="sep">/</span>}
                  {c.to ? <span style={{ cursor: "pointer" }} onClick={() => go(c.to)}>{c.label}</span>
                        : <span className="cur">{c.label}</span>}
                </React.Fragment>
              ))}
            </div>
          )}
          <div className="topbar-spacer" />
          <button className="search-trigger" onClick={() => setSearchOpen(true)} title="Search the library (press /)">
            <Icon name="search" size={15} /> <span className="st-label">Search</span> <kbd>/</kbd>
          </button>
          {route.name !== "review" && route.name !== "quiz" && (
            <>
              <button className={"nav-link" + (route.name === "progress" ? " active" : "")} onClick={() => go({ name: "progress" })}>
                <Icon name="grid" size={15} /> Progress
              </button>
              <button className="nav-link" title="Study mode, reading & pace"
                onClick={() => window.postMessage({ type: "__activate_edit_mode" }, "*")}>
                <Icon name="sliders" size={15} /> Tweaks
              </button>
              {window.AUTH && (
                <button className="nav-link" title="Sign out" onClick={() => AUTH.signOut()}>
                  <Icon name="arrowR" size={15} /> Sign out
                </button>
              )}
              <span className="xp-pill" title="Experience points"><Icon name="bolt" size={14} /> {GAMIFY.totalXP()}</span>
              <span className="pill-stat flame"><Icon name="flame" size={15} /> {streak}</span>
              <span className="pill-stat"><Icon name="clock" size={15} /> <b>{totals.due + Math.min(totals.new, newLimit)}</b> due</span>
            </>
          )}
        </div>
      </div>
      {body}
      <MarrowTweaks t={t} setTweak={setTweak} />
      <MarrowSearch open={searchOpen} onClose={() => setSearchOpen(false)} go={go} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
