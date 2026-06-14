/* Small shared UI bits: progress ring, bar, and the mind map.
   (Dashboard/SubjectView/ResourceView now live in library.jsx.) */
const { useState, useEffect, useRef, useMemo } = React;

function ProgressRing({ pct, size = 46, color }) {
  const r = (size - 6) / 2, c = 2 * Math.PI * r;
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--line)" strokeWidth="4" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color || "var(--accent)"} strokeWidth="4"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct/100)}
          style={{ transition: "stroke-dashoffset .6s cubic-bezier(.2,.7,.2,1)" }} />
      </svg>
      <span className="pct">{pct}%</span>
    </div>
  );
}

function Bar({ pct, color }) {
  return <div className="bar"><i style={{ width: pct + "%", background: color || "var(--accent)" }} /></div>;
}

/* ---------- Mind map ---------- */
function MindMap({ map, accent }) {
  const [active, setActive] = useState(null);
  const W = 1000, H = 560;
  const pos = id => map.nodes.find(n => n.id === id);
  const px = n => (n.x / 100) * W, py = n => (n.y / 100) * H;
  return (
    <div>
      <p className="lede" style={{ marginTop: 0, marginBottom: 18, fontSize: 15 }}>How the ideas connect. Tap a node to trace its links.</p>
      <div className="map-frame" style={{ "--accent": accent }}>
        <svg className="map-svg" viewBox={`0 0 ${W} ${H}`}>
          {map.links.map(([a, b], i) => {
            const na = pos(a), nb = pos(b);
            const on = active && (active === a || active === b);
            return <path key={i} className="map-link" d={`M ${px(na)} ${py(na)} C ${px(na)} ${(py(na)+py(nb))/2}, ${px(nb)} ${(py(na)+py(nb))/2}, ${px(nb)} ${py(nb)}`}
              style={{ stroke: on ? accent : "var(--line-strong)", strokeWidth: on ? 3 : 2, opacity: active && !on ? .3 : 1, transition: "all .25s" }} />;
          })}
          {map.nodes.map(n => {
            const w = Math.max(120, n.label.length * 8.4 + 28), h = 40;
            const isActive = active === n.id;
            return (
              <g key={n.id} className={"map-node" + (isActive ? " active" : "")} style={{ cursor: "pointer", opacity: active && !isActive && !map.links.some(([a,b]) => (a===active&&b===n.id)||(b===active&&a===n.id)) ? .45 : 1, transition: "opacity .25s" }}
                onClick={() => setActive(isActive ? null : n.id)}>
                <rect x={px(n) - w/2} y={py(n) - h/2} width={w} height={h} rx="11" style={{ filter: "drop-shadow(0 2px 6px rgba(40,38,30,.08))" }} />
                <text x={px(n)} y={py(n) + 1} textAnchor="middle" dominantBaseline="middle">{n.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* ---------- Collapsible tree mind map (e.g. NotebookLM-derived) ---------- */
function TreeNode({ node, depth, openDepth }) {
  const kids = node.children || [];
  const [open, setOpen] = useState(depth < openDepth);
  return (
    <li className={"tn depth-" + depth}>
      <button className={"tn-label" + (kids.length ? " has-kids" : "") + (open ? " open" : "")}
        onClick={() => kids.length && setOpen(o => !o)}>
        {kids.length > 0 && <span className="tn-caret">{open ? "−" : "+"}</span>}
        <span>{node.name}</span>
        {kids.length > 0 && !open && <span className="tn-count">{kids.length}</span>}
      </button>
      {kids.length > 0 && open && (
        <ul className="tn-kids">
          {kids.map((k, i) => <TreeNode key={i} node={k} depth={depth + 1} openDepth={openDepth} />)}
        </ul>
      )}
    </li>
  );
}

function TreeMindMap({ map, accent }) {
  const [openDepth, setOpenDepth] = useState(2); // root + chapters open by default
  const expanded = openDepth > 3;
  return (
    <div style={{ "--accent": accent }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
        <p className="lede" style={{ margin: 0, fontSize: 15, flex: 1 }}>The whole document as a living map. Tap a branch to open it.</p>
        <button className="btn subtle" onClick={() => setOpenDepth(expanded ? 2 : 99)}>{expanded ? "Collapse" : "Expand all"}</button>
      </div>
      <div className="map-frame tree-frame">
        <ul className="tree-root" key={openDepth}>
          <TreeNode node={map.tree} depth={0} openDepth={openDepth} />
        </ul>
      </div>
    </div>
  );
}

Object.assign(window, { MindMap, TreeMindMap, ProgressRing, Bar });
