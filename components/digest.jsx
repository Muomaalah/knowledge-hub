/* Digest stack — renders the layered "Generate digest" experience for a section.
   Each layer builds on the last; a press of "Generate digest" reveals the next,
   deeper layer with a brief generation animation. Listen = browser TTS, Reinforce
   = jump into a quiz/flashcards drawn from this section. */
const { useState: useStateD, useRef: useRefD } = React;

const TIER_LABEL = { 1: "The Gist", 2: "Core Mechanics", 3: "Deep Dive", 4: "Connections & Mastery" };

/* ---- text extraction for TTS ---- */
function layerToSpeech(layer) {
  const parts = [];
  if (layer.recap) parts.push(layer.recap);
  (layer.blocks || []).forEach(b => {
    if (b.type === "lead" || b.type === "p") parts.push(b.text);
    else if (b.type === "h") parts.push(b.text + ".");
    else if (b.type === "points" || b.type === "steps") { if (b.title) parts.push(b.title + ":"); (b.items || []).forEach(it => parts.push(it)); }
    else if (b.type === "callout") parts.push(b.text);
    else if (b.type === "example") parts.push((b.title ? b.title + ". " : "") + b.text);
    else if (b.type === "exercise") parts.push("Exercise. " + b.prompt);
    else if (b.type === "statute") {
      if (b.cite) parts.push((b.act || "") + " " + b.cite + (b.heading ? ", " + b.heading : "") + ".");
      (b.clauses || []).forEach(c => { parts.push((c.n ? c.n + " " : "") + c.quote); if (c.plain) parts.push("In plain terms: " + c.plain); });
    }
    else if (b.type === "cite") { parts.push("As " + (b.ref || "the Act") + " puts it: " + b.quote); }
  });
  return parts.join(" ");
}

/* ---- one content block ---- */
function DigestBlock({ block }) {
  if (!block) return null;
  switch (block.type) {
    case "lead": return <p className="dlead">{block.text}</p>;
    case "p": return <p className="dpara">{block.text}</p>;
    case "h": return <h4 className="dblock-h">{block.text}</h4>;
    case "points":
      return (<>{block.title && <h4 className="dblock-h">{block.title}</h4>}
        <ul className="dpoints">{(block.items || []).map((it, i) => <li key={i}>{it}</li>)}</ul></>);
    case "steps":
      return (<>{block.title && <h4 className="dblock-h">{block.title}</h4>}
        <ol className="dsteps">{(block.items || []).map((it, i) => <li key={i}>{it}</li>)}</ol></>);
    case "callout":
      return (<div className="dcallout"><div className="lab">{block.label || "Key insight"}</div><p>{block.text}</p></div>);
    case "example":
      return (<div className="dexample"><div className="lab"><Icon name="bolt" size={13} /> {block.title || "In practice"}</div><p>{block.text}</p></div>);
    case "exercise": return <ExerciseBlock block={block} />;
    case "diagram": return <Diagram spec={block.spec} accent="var(--accent)" />;
    case "svg": return <SketchBlock block={block} />;
    case "image": return <ImageBlock block={block} />;
    case "table": return <TableBlock block={block} />;
    case "statute": return <StatuteBlock block={block} />;
    case "cite": return <CiteBlock block={block} />;
    case "sources":
      return (<div className="dsources"><div className="lab"><Icon name="book" size={13} /> Sources &amp; further reading</div>
        <ul>{(block.items || []).map((s, i) => <li key={i}><b>{s.title}</b>{s.author ? <i> — {s.author}</i> : null}{s.note ? <> · {s.note}</> : null}</li>)}</ul></div>);
    default: return null;
  }
}

/* Supporting quote — a compact direct quotation that BACKS an explanation. The
   prose leads; this sits after it as authority. block = { ref, quote, note? }. */
function CiteBlock({ block }) {
  return (
    <div className="citeq">
      <div className="citeq-mark"><Icon name="scale" size={15} /></div>
      <div className="citeq-body">
        <p className="citeq-quote">{block.quote}</p>
        <div className="citeq-ref">{block.ref}{block.note ? <span className="citeq-note"> · {block.note}</span> : null}</div>
      </div>
    </div>
  );
}

/* Annotated statute — the verbatim provision quoted clause-by-clause, each clause
   paired with a plain-English breakdown. block = { act, cite, heading, source?,
   note?, clauses:[{n, quote, plain}] }. */
function StatuteBlock({ block }) {
  const clauses = block.clauses || [];
  return (
    <figure className="diagram statute">
      <figcaption className="statute-head">
        <span className="statute-cite"><Icon name="scale" size={14} /> {block.act}{block.cite ? " · " + block.cite : ""}</span>
        {block.heading && <span className="statute-heading">{block.heading}</span>}
      </figcaption>
      <div className="statute-body">
        {clauses.map((c, i) => (
          <div className="statute-clause" key={i}>
            <blockquote className="sc-quote">
              {c.n && <span className="sc-n">{c.n}</span>}
              <span className="sc-text">{c.quote}</span>
            </blockquote>
            {c.plain && (
              <div className="sc-plain">
                <span className="sc-lab">In plain terms</span>
                <span>{c.plain}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      {block.note && <p className="statute-note">{block.note}</p>}
      {block.source && <p className="diagram-caption">Quoted from: {block.source}</p>}
    </figure>
  );
}

/* Bespoke illustrative sketch — hand-authored inline SVG (gradients, labels,
   cross-sections) rendered on a light "plate" so it reads in light & dark mode. */
function SketchBlock({ block }) {
  return (
    <figure className="diagram sketch">
      {block.title && <figcaption className="diagram-title"><span className="diagram-kicker">Sketch</span>{block.title}</figcaption>}
      <div className="diagram-body sketch-plate">
        <svg className="sketch-svg" viewBox={block.viewBox || "0 0 800 320"} xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet" dangerouslySetInnerHTML={{ __html: block.body || "" }} />
      </div>
      {block.caption && <p className="diagram-caption">{block.caption}</p>}
    </figure>
  );
}

/* Data table — for thresholds, schedules, committee compositions, timelines.
   block = { type:"table", title?, caption?, columns:[..], rows:[[..]], align?:["l"|"c"|"r"],
             highlightCol?: index } — first column is treated as the row label. */
function TableBlock({ block }) {
  const cols = block.columns || [];
  const align = block.align || [];
  const hi = typeof block.highlightCol === "number" ? block.highlightCol : -1;
  return (
    <figure className="diagram dtable-wrap">
      {block.title && <figcaption className="diagram-title"><span className="diagram-kicker">Table</span>{block.title}</figcaption>}
      <div className="dtable-scroll">
        <table className="dtable">
          <thead><tr>{cols.map((c, i) => <th key={i} className={(align[i] ? "al-" + align[i] : "") + (i === hi ? " hi" : "")}>{c}</th>)}</tr></thead>
          <tbody>
            {(block.rows || []).map((r, ri) => (
              <tr key={ri}>
                {r.map((cell, ci) => ci === 0
                  ? <th key={ci} scope="row" className={align[ci] ? "al-" + align[ci] : ""}>{cell}</th>
                  : <td key={ci} className={(align[ci] ? "al-" + align[ci] : "") + (ci === hi ? " hi" : "")}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.caption && <p className="diagram-caption">{block.caption}</p>}
    </figure>
  );
}

/* Raster artwork (e.g. a NotebookLM infographic) — same plate treatment as sketches. */
function ImageBlock({ block }) {
  return (
    <figure className="diagram sketch">
      {block.title && <figcaption className="diagram-title"><span className="diagram-kicker">{block.kicker || "Infographic"}</span>{block.title}</figcaption>}
      <div className="diagram-body sketch-plate">
        <img className="dimg" src={block.src} alt={block.title || "illustration"} loading="lazy" />
      </div>
      {block.caption && <p className="diagram-caption">{block.caption}</p>}
    </figure>
  );
}

function ExerciseBlock({ block }) {
  const [open, setOpen] = useStateD(false);
  return (
    <div className="dexercise">
      <div className="lab"><Icon name="target" size={13} /> Try it</div>
      <p className="prompt">{block.prompt}</p>
      {block.answer && (open
        ? <div className="answer">{block.answer}</div>
        : <button className="btn subtle reveal" onClick={() => setOpen(true)}><Icon name="eye" size={15} /> Reveal a model answer</button>)}
    </div>
  );
}

/* ---- one digest layer ---- */
function DigestLayerView({ layer, accent, speaking, onSpeak, onReinforce, canReinforce }) {
  const tier = layer.tier || 1;
  const sources = (layer.blocks || []).some(b => b.type === "sources") ? null : (layer.sources || []);
  return (
    <section className={"digest-layer tier-" + tier + " fade"}>
      <div className="dl-head">
        <div className="dl-tier">{tier}</div>
        <div className="dl-titles">
          <div className="dl-kicker">Layer {tier} · {layer.minutes || ""}{layer.minutes ? " min" : ""}</div>
          <div className="dl-title">{layer.title || TIER_LABEL[tier]}</div>
        </div>
        <div className="dl-meta"><Icon name="clock" size={14} /> {layer.minutes || "—"} min</div>
      </div>
      {layer.buildsOn && layer.recap && (
        <p className="dl-recap"><b>Builds on {layer.buildsOn}:</b> {layer.recap}</p>
      )}
      <div className="dl-body">
        {(layer.blocks || []).map((b, i) => <DigestBlock key={i} block={b} />)}
        {sources && sources.length > 0 && (
          <div className="dsources"><div className="lab"><Icon name="book" size={13} /> Sources &amp; further reading</div>
            <ul>{sources.map((s, i) => <li key={i}><b>{s.title}</b>{s.author ? <i> — {s.author}</i> : null}{s.note ? <> · {s.note}</> : null}</li>)}</ul></div>
        )}
      </div>
      <div className="dl-actions">
        <button className={"btn subtle" + (speaking ? " speaking" : "")} onClick={onSpeak}>
          <Icon name={speaking ? "clock" : "eye"} size={16} /> {speaking ? "Stop" : "Listen"}
        </button>
        <div className="spacer" />
        {canReinforce && (
          <button className="btn ghost" onClick={onReinforce}><Icon name="target" size={16} /> Reinforce</button>
        )}
      </div>
    </section>
  );
}

/* ---- generate-next card with a faux generation animation ---- */
function GenerateCard({ nextLayer, onUnlock, accent }) {
  const [gen, setGen] = useStateD(false);
  const [pct, setPct] = useStateD(0);
  const timer = useRefD(null);
  const steps = ["Reviewing the section…", "Pulling in the best sources…", "Distilling key ideas…", "Drawing it together…"];
  const [stepIdx, setStepIdx] = useStateD(0);

  function start() {
    if (gen) return;
    setGen(true); setPct(0); setStepIdx(0);
    let p = 0;
    timer.current = setInterval(() => {
      p += 6 + Math.random() * 10;
      setStepIdx(Math.min(steps.length - 1, Math.floor((p / 100) * steps.length)));
      if (p >= 100) {
        clearInterval(timer.current);
        setPct(100);
        setTimeout(() => onUnlock(), 280);
      } else setPct(p);
    }, 220);
  }

  const tier = nextLayer.tier || 1;
  return (
    <div className="digest-locked">
      <div className="next-kicker">Next layer · ~{nextLayer.minutes || 20} min</div>
      <div className="next-title">{nextLayer.title || TIER_LABEL[tier]}</div>
      <div className="next-desc">{nextLayer.teaser || "A deeper pass that builds on what you've just read."}</div>
      {!gen ? (
        <button className="btn primary lg gen-digest" onClick={start}>
          <Icon name="spark" size={18} /> Generate digest
        </button>
      ) : (
        <div className="gen-progress">
          <div className="glabel"><Spinner /> {steps[stepIdx]}</div>
          <div className="gen-bar"><i style={{ width: pct + "%" }} /></div>
        </div>
      )}
    </div>
  );
}

/* ---- the full stack ---- */
function DigestStack({ subject, section, unlocked, onUnlock, speakingLayer, onSpeak, onReinforce }) {
  const layers = section.digests || [];
  if (!layers.length) return <p className="lede">No digest authored for this section yet.</p>;
  const shown = layers.slice(0, unlocked);
  const next = unlocked < layers.length ? layers[unlocked] : null;
  return (
    <div className="digest-stack">
      {shown.map((layer, i) => (
        <DigestLayerView key={i} layer={layer} accent={subject.accent}
          speaking={speakingLayer === i} onSpeak={() => onSpeak(i, layerToSpeech(layer))}
          onReinforce={onReinforce} canReinforce={(section.cards || []).length > 0} />
      ))}
      {next
        ? <GenerateCard key={"gen-" + unlocked} nextLayer={next} accent={subject.accent} onUnlock={() => onUnlock(unlocked + 1)} />
        : (
          <div className="digest-layer"><div className="dl-body section-complete">
            <div className="ico"><Icon name="check" size={28} stroke={2} /></div>
            <h3>You've unlocked the full digest</h3>
            <p>All {layers.length} layers of <b>{section.name}</b> are open. Reinforce it with a quick quiz to lock it into memory.</p>
            {(section.cards || []).length > 0 && <button className="btn primary" onClick={onReinforce}><Icon name="target" size={16} /> Reinforce now</button>}
          </div></div>
        )}
    </div>
  );
}

window.DigestStack = DigestStack;
window.layerToSpeech = layerToSpeech;
