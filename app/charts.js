// Hand-drawn SVG charts for Ten Questions. No library, no network: every
// chart is built from the numbers in data.js and drawn as inline SVG.

const NS = "http://www.w3.org/2000/svg";
const INK = "#1c2430";
const MUTED = "#6b7280";
const TERRA = "#c4502a";
const TEAL = "#14524f";

function el(name, attrs, text) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  return node;
}

function fmt(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

// Horizontal bars. rows: [[label, value], ...]
export function barChart(chart) {
  const W = 640;
  const rowH = 44;
  const top = 34;
  const H = top + chart.rows.length * rowH + 30;
  const max = Math.max(...chart.rows.map((r) => r[1]));
  const svg = el("svg", {
    viewBox: `0 0 ${W} ${H}`,
    role: "img",
    "aria-label": chart.title,
  });
  svg.appendChild(
    el("text", { x: 0, y: 20, "font-size": 15, "font-weight": 700, fill: INK }, chart.title),
  );
  const labelW = 190;
  const barX = labelW + 10;
  const barW = W - barX - 64;
  chart.rows.forEach(([label, value], i) => {
    const y = top + i * rowH;
    svg.appendChild(
      el("text", { x: 0, y: y + 19, "font-size": 14, fill: INK }, label),
    );
    const w = Math.max(2, (value / max) * barW);
    const rect = el("rect", {
      x: barX,
      y,
      width: w,
      height: 26,
      rx: 3,
      fill: i === 0 ? TERRA : TEAL,
    });
    rect.appendChild(el("title", {}, `${label}: ${fmt(value)} ${chart.unit}`));
    svg.appendChild(rect);
    svg.appendChild(
      el(
        "text",
        { x: barX + w + 8, y: y + 19, "font-size": 14, "font-weight": 700, fill: INK },
        fmt(value),
      ),
    );
  });
  svg.appendChild(
    el("text", { x: 0, y: H - 6, "font-size": 12, fill: MUTED }, chart.unit + " — " + chart.note),
  );
  return svg;
}

// Line chart. points: [[year, value], ...]
export function lineChart(chart) {
  const W = 640;
  const H = 300;
  const padL = 46;
  const padR = 20;
  const padT = 34;
  const padB = 34;
  const vals = chart.points.map((p) => p[1]);
  let lo = Math.min(...vals);
  let hi = Math.max(...vals);
  const span = hi - lo || 1;
  lo = lo - span * 0.15;
  hi = hi + span * 0.15;
  const x = (i) => padL + (i / (chart.points.length - 1)) * (W - padL - padR);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
  const svg = el("svg", {
    viewBox: `0 0 ${W} ${H}`,
    role: "img",
    "aria-label": chart.title,
  });
  svg.appendChild(
    el("text", { x: 0, y: 20, "font-size": 15, "font-weight": 700, fill: INK }, chart.title),
  );
  // Gridlines at the min, middle and max of the shown range.
  [lo, (lo + hi) / 2, hi].forEach((v) => {
    svg.appendChild(
      el("line", { x1: padL, y1: y(v), x2: W - padR, y2: y(v), stroke: "#e5ddd0", "stroke-width": 1 }),
    );
    svg.appendChild(
      el("text", { x: 4, y: y(v) + 4, "font-size": 11, fill: MUTED }, fmt(v)),
    );
  });
  const d = chart.points
    .map(([yr, v], i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`)
    .join(" ");
  svg.appendChild(el("path", { d, fill: "none", stroke: TERRA, "stroke-width": 3, "stroke-linejoin": "round" }));
  chart.points.forEach(([yr, v], i) => {
    const dot = el("circle", { cx: x(i), cy: y(v), r: 5, fill: "#faf6ef", stroke: TERRA, "stroke-width": 2.5 });
    dot.appendChild(el("title", {}, `${yr}: ${fmt(v)} ${chart.unit}`));
    svg.appendChild(dot);
    svg.appendChild(
      el("text", { x: x(i), y: H - 10, "font-size": 12, "text-anchor": "middle", fill: MUTED }, String(yr)),
    );
    svg.appendChild(
      el("text", { x: x(i), y: y(v) - 10, "font-size": 12, "font-weight": 700, "text-anchor": "middle", fill: INK }, fmt(v)),
    );
  });
  return svg;
}

export function renderChart(chart) {
  return chart.type === "bar" ? barChart(chart) : lineChart(chart);
}

// Plain data table for the same numbers, for the Chart/Table toggle.
export function renderTable(chart) {
  const table = document.createElement("table");
  table.className = "data-table";
  const head = document.createElement("tr");
  const isLine = chart.type === "line";
  head.innerHTML = `<th>${isLine ? "Year" : "Item"}</th><th>${chart.unit}</th>`;
  table.appendChild(head);
  const rows = chart.type === "bar" ? chart.rows : chart.points;
  for (const [label, value] of rows) {
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    td1.textContent = String(label);
    const td2 = document.createElement("td");
    td2.textContent = fmt(value);
    tr.appendChild(td1);
    tr.appendChild(td2);
    table.appendChild(tr);
  }
  const cap = document.createElement("p");
  cap.className = "chart-note";
  cap.textContent = chart.note;
  const wrap = document.createElement("div");
  wrap.appendChild(table);
  wrap.appendChild(cap);
  return wrap;
}
