import { money, num } from "../money.js";
import { esc } from "../widgets/bits.js";
import { GUIDES } from "../../data/guides.js";
import { BENCHMARKS } from "../../data/benchmarks.js";

function figure(row) {
  if (row.unit.startsWith("USD")) return money(row.value);
  const digits = row.unit.includes("cent") || String(row.value).includes(".") ? 2 : 1;
  return num(row.value, digits) + " " + row.unit;
}

export function render(root, query) {
  const open = query.id || GUIDES[0].id;
  const byId = Object.fromEntries(BENCHMARKS.map((row) => [row.id, row]));
  root.innerHTML = `
    <div class="page-head"><div><h1>Practical guides</h1><p>Written for a household plan. Each figure is the published number the guide relies on.</p></div></div>
    <div class="chip-row">${GUIDES.map((guide) => `<a class="chip ${guide.id === open ? "on" : ""}" href="#/guides?id=${esc(guide.id)}">${esc(guide.title)}</a>`).join("")}</div>
    ${GUIDES.map((guide) => {
      const figures = guide.benchmarkIds.map((id) => byId[id]).filter(Boolean);
      return `<article class="card" id="${esc(guide.id)}" style="margin-bottom:8px">
        <h2>${esc(guide.title)}</h2>
        <p>${esc(guide.summary)}</p>
        <ol class="mini">${guide.steps.map((step) => `<li style="margin:4px 0">${esc(step)}</li>`).join("")}</ol>
        <h3 class="group-h">Figures this guide uses</h3>
        <ul class="list">${figures.map((row) => `<li><span>${esc(row.label)}<div class="mini">${esc(row.source)} · ${esc(row.period)}</div></span><span class="money">${esc(figure(row))}</span></li>`).join("")}</ul>
      </article>`;
    }).join("")}
    <p class="source">The Okafor-Reyes amounts mentioned in a guide are the example household, not a survey average.</p>`;
  const current = root.querySelector("#" + CSS.escape(open));
  if (query.id && current) current.scrollIntoView();
}
