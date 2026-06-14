/* Inline SVG icons — stroke-based, 1.6 weight. */
const Icon = ({ name, size = 20, stroke = 1.6, style }) => {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round", style };
  const paths = {
    drop: <path d="M12 3s6 6.5 6 10.5a6 6 0 0 1-12 0C6 9.5 12 3 12 3Z" />,
    doc: <g><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></g>,
    grid: <g><rect x="4" y="4" width="7" height="7" rx="1.4"/><rect x="13" y="4" width="7" height="7" rx="1.4"/><rect x="4" y="13" width="7" height="7" rx="1.4"/><rect x="13" y="13" width="7" height="7" rx="1.4"/></g>,
    spark: <path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3Z"/>,
    book: <g><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M4 5.5V20.5"/></g>,
    cards: <g><rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h10a2 2 0 0 1 2 2v9"/></g>,
    map: <g><path d="M9 6 3 4v14l6 2 6-2 6 2V6l-6-2-6 2Z"/><path d="M9 6v14M15 4v14"/></g>,
    flame: <path d="M12 3c.5 3-2 4-2 7a2 2 0 0 0 4 0c0-1 .8-1.5 1.2-1 1.2 1.4 1.8 3 1.8 4.5a5 5 0 1 1-10 0C7 13 9 11 12 3Z"/>,
    arrowR: <path d="M5 12h14M13 6l6 6-6 6"/>,
    arrowL: <path d="M19 12H5M11 6l-6 6 6 6"/>,
    check: <path d="M5 12.5 10 17.5 19 6.5"/>,
    layers: <g><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="M3 13l9 5 9-5"/></g>,
    target: <g><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/></g>,
    clock: <g><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></g>,
    eye: <g><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></g>,
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>,
    sun: <g><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8"/></g>,
    sliders: <g><path d="M4 6h11M19 6h1M4 12h3M11 12h9M4 18h7M15 18h5"/><circle cx="17" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="13" cy="18" r="2"/></g>,
    scale: <g><path d="M12 4v15M7 21h10"/><path d="M6 7h12"/><path d="M6 7l-2.5 5.5a2.8 2.8 0 0 0 5 0L6 7ZM18 7l-2.5 5.5a2.8 2.8 0 0 0 5 0L18 7Z"/></g>,
    bank: <g><path d="M3 9 12 4l9 5"/><path d="M5 10v7M9.3 10v7M14.7 10v7M19 10v7"/><path d="M3.5 20h17M4.5 17h15"/></g>,
    search: <g><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></g>
  };
  return <svg {...p}>{paths[name] || null}</svg>;
};
window.Icon = Icon;