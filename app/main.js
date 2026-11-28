// Wires up Ten Questions: draws every chapter's chart from data.js, builds
// the matching data table, and runs the Chart/Table toggle in each chapter.

import { CHARTS } from "./data.js";
import { renderChart, renderTable } from "./charts.js";

function wireChapter(section) {
  const key = section.dataset.chart;
  const chart = CHARTS[key];
  if (!chart) return;
  const holder = section.querySelector(".chart-holder");
  const tableHolder = section.querySelector(".table-holder");
  holder.appendChild(renderChart(chart));
  tableHolder.appendChild(renderTable(chart));
  const buttons = section.querySelectorAll(".view-toggle button");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const showTable = btn.dataset.view === "table";
      holder.hidden = showTable;
      tableHolder.hidden = !showTable;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    });
  });
}

document.querySelectorAll("section.question").forEach(wireChapter);

// Highlight the current chapter in the contents list while reading.
const links = [...document.querySelectorAll(".contents a")];
const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => a.classList.remove("current"));
      byId.get(entry.target.id)?.classList.add("current");
    }
  },
  { rootMargin: "-20% 0px -70% 0px" },
);
document.querySelectorAll("section.question").forEach((s) => observer.observe(s));
