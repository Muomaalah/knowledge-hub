/* Diagram library — data-driven, theme-aware visual breakdowns for hard concepts.
   HTML-based for text-heavy types (flow / compare / layers), inline SVG for the
   geometric ones (cycle / matrix / hierarchy / timeline). Every diagram inherits
   --accent from its host section so it recolours per subject and in dark mode.

   spec = { type, title?, caption?, ...typeFields }
     flow      { steps:[{label, sub?}], orientation? }
     compare   { columns:[{head, items:[string]}] }
     layers    { layers:[{label, sub?}], shape?:"stack"|"pyramid" }
     cycle     { steps:[{label}] }
     matrix    { axes:{x:[lowLabel,highLabel], y:[lowLabel,highLabel]}, items:[{label,x,y}] }  // x,y in 0..1
     hierarchy { root:{label}, children:[{label, sub?}] }
     timeline  { items:[{label, sub?, when?}] }
*/

function Diagram({ spec, accent }) {
  if (!spec) return null;
  const a = accent || "var(--accent)";
  let body = null;
  switch (spec.type) {
    case "flow": body = <FlowDiagram spec={spec} />; break;
    case "compare": body = <CompareDiagram spec={spec} />; break;
    case "layers": body = <LayersDiagram spec={spec} />; break;
    case "cycle": body = <CycleDiagram spec={spec} accent={a} />; break;
    case "matrix": body = <MatrixDiagram spec={spec} accent={a} />; break;
    case "hierarchy": body = <HierarchyDiagram spec={spec} accent={a} />; break;
    case "timeline": body = <TimelineDiagram spec={spec} />; break;
    default: body = null;
  }
  if (!body) return null;
  // Only redefine --accent when an explicit colour is passed. Setting
  // --accent: var(--accent) would be self-referential (cyclic → invalid),
  // which is why we let it inherit from the section by default.
  const explicit = typeof a === "string" && a.charAt(0) === "#";
  return (
    <figure className="diagram" style={explicit ? { "--accent": a } : undefined}>
      {spec.title && <figcaption className="diagram-title"><span className="diagram-kicker">Diagram</span>{spec.title}</figcaption>}
      <div className="diagram-body">{body}</div>
      {spec.caption && <p className="diagram-caption">{spec.caption}</p>}
    </figure>
  );
}

/* ---- HTML diagrams ---- */
function FlowDiagram({ spec }) {
  const steps = spec.steps || [];
  const vertical = spec.orientation === "vertical" || steps.length > 5;
  return (
    <ol className={"dflow" + (vertical ? " vert" : "")}>
      {steps.map((s, i) => (
        <li key={i} className="dflow-item">
          <div className="dflow-card">
            <span className="dflow-n">{i + 1}</span>
            <span className="dflow-text"><b>{s.label}</b>{s.sub && <span>{s.sub}</span>}</span>
          </div>
          {i < steps.length - 1 && <span className="dflow-arrow" aria-hidden="true">{vertical ? "↓" : "→"}</span>}
        </li>
      ))}
    </ol>
  );
}

function CompareDiagram({ spec }) {
  const cols = spec.columns || [];
  return (
    <div className="dcompare" style={{ gridTemplateColumns: `repeat(${cols.length}, minmax(0,1fr))` }}>
      {cols.map((c, i) => (
        <div key={i} className="dcompare-col">
          <div className="dcompare-head">{c.head}</div>
          <ul>{(c.items || []).map((it, j) => <li key={j}>{it}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

function LayersDiagram({ spec }) {
  const layers = spec.layers || [];
  const pyramid = spec.shape === "pyramid";
  const n = layers.length || 1;
  return (
    <div className="dlayers">
      {layers.map((l, i) => {
        const w = pyramid ? Math.round(54 + (i / Math.max(1, n - 1)) * 46) : 100;
        const tint = Math.round((0.14 + (i / Math.max(1, n)) * 0.52) * 100);
        const light = tint < 44;
        return (
          <div key={i} className="dlayer" style={{
            width: w + "%",
            background: `color-mix(in srgb, var(--accent) ${tint}%, var(--paper))`,
            color: light ? "var(--ink)" : "#fff",
            borderColor: `color-mix(in srgb, var(--accent) ${Math.min(100, tint + 18)}%, var(--paper))`
          }}>
            <b>{l.label}</b>{l.sub && <span>{l.sub}</span>}
          </div>
        );
      })}
    </div>
  );
}

/* ---- SVG diagrams (use currentColor = accent via style) ---- */
function CycleDiagram({ spec, accent }) {
  const steps = spec.steps || [];
  const n = Math.max(1, steps.length);
  const W = 440, H = 380, cx = 220, cy = 190, R = 126;
  const pos = (i) => { const ang = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)]; };
  return (
    <svg className="dsvg" viewBox={`0 0 ${W} ${H}`} style={{ color: accent }}>
      <defs>
        <marker id="dcyc-ah" markerWidth="10" markerHeight="10" refX="7" refY="3.5" orient="auto">
          <path d="M0 0 L7 3.5 L0 7 z" fill="currentColor" />
        </marker>
      </defs>
      {steps.map((s, i) => {
        const [x1, y1] = pos(i), [x2, y2] = pos((i + 1) % n);
        const mx = (x1 + x2) / 2 + (cy - (y1 + y2) / 2) * 0.12;
        const my = (y1 + y2) / 2 + ((x1 + x2) / 2 - cx) * 0.12;
        return <path key={"l" + i} d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none"
          stroke="currentColor" strokeWidth="2" opacity=".55" markerEnd="url(#dcyc-ah)" />;
      })}
      {steps.map((s, i) => {
        const [x, y] = pos(i);
        const label = s.label || "";
        const w = Math.max(92, label.length * 6.9 + 26), h = 38;
        return (
          <g key={"n" + i}>
            <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="10"
              fill="var(--paper)" stroke="currentColor" strokeWidth="1.5" />
            <circle cx={x - w / 2 + 14} cy={y} r="9" fill="currentColor" />
            <text x={x - w / 2 + 14} y={y + 3.5} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{i + 1}</text>
            <text x={x + 8} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--ink)">{label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function MatrixDiagram({ spec, accent }) {
  const items = spec.items || [];
  const ax = spec.axes || { x: ["Low", "High"], y: ["Low", "High"] };
  const W = 380, H = 340, P = 46, S = W - P * 2, T = H - P * 2 - 16;
  const X = (v) => P + v * S, Y = (v) => P + (1 - v) * T;
  return (
    <svg className="dsvg" viewBox={`0 0 ${W} ${H}`} style={{ color: accent }}>
      <rect x={P} y={P} width={S} height={T} rx="10" fill="var(--paper)" stroke="var(--line-strong)" strokeWidth="1.5" />
      <line x1={P} y1={P + T / 2} x2={P + S} y2={P + T / 2} stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="4 4" />
      <line x1={P + S / 2} y1={P} x2={P + S / 2} y2={P + T} stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="4 4" />
      <text x={P} y={H - 16} fontSize="11" fontWeight="600" fill="var(--ink-faint)">{ax.x[0]}</text>
      <text x={P + S} y={H - 16} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--ink-faint)">{ax.x[1]}</text>
      <text x={P - 10} y={P + T} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--ink-faint)" transform={`rotate(-90 ${P - 10} ${P + T})`}>{ax.y[0]}</text>
      <text x={P - 10} y={P} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--ink-faint)" transform={`rotate(-90 ${P - 10} ${P})`}>{ax.y[1]}</text>
      {items.map((it, i) => {
        const cx = X(Math.min(1, Math.max(0, it.x))), cy = Y(Math.min(1, Math.max(0, it.y)));
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r="6" fill="currentColor" />
            <text x={cx} y={cy - 11} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--ink)">{it.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function HierarchyDiagram({ spec, accent }) {
  const root = spec.root || { label: "" };
  const kids = spec.children || [];
  const n = Math.max(1, kids.length);
  const W = 460, H = 230, rw = Math.max(120, (root.label || "").length * 7 + 28);
  const colW = W / n;
  const ky = 168;
  return (
    <svg className="dsvg" viewBox={`0 0 ${W} ${H}`} style={{ color: accent }}>
      {kids.map((k, i) => {
        const kx = colW * (i + 0.5);
        return <path key={"e" + i} d={`M ${W / 2} 64 C ${W / 2} 120, ${kx} 110, ${kx} ${ky - 18}`} fill="none" stroke="var(--line-strong)" strokeWidth="1.6" />;
      })}
      <g>
        <rect x={W / 2 - rw / 2} y="22" width={rw} height="42" rx="11" fill="currentColor" />
        <text x={W / 2} y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{root.label}</text>
      </g>
      {kids.map((k, i) => {
        const kx = colW * (i + 0.5), w = Math.min(colW - 14, Math.max(96, (k.label || "").length * 6.8 + 22));
        return (
          <g key={"k" + i}>
            <rect x={kx - w / 2} y={ky - 18} width={w} height={k.sub ? 50 : 38} rx="10" fill="var(--paper)" stroke="currentColor" strokeWidth="1.5" />
            <text x={kx} y={ky + (k.sub ? -1 : 4)} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--ink)">{k.label}</text>
            {k.sub && <text x={kx} y={ky + 16} textAnchor="middle" fontSize="10.5" fill="var(--ink-faint)">{k.sub}</text>}
          </g>
        );
      })}
    </svg>
  );
}

function TimelineDiagram({ spec }) {
  const items = spec.items || [];
  return (
    <ol className="dtimeline">
      {items.map((it, i) => (
        <li key={i} className="dtl-item">
          <span className="dtl-dot" />
          <div className="dtl-card">
            {it.when && <span className="dtl-when">{it.when}</span>}
            <b>{it.label}</b>
            {it.sub && <span className="dtl-sub">{it.sub}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}

window.Diagram = Diagram;
