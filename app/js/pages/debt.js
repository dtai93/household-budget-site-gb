import { snapshot } from "../store.js";
import { comparePayoff } from "../debt-math.js";
import { lineChart } from "../charts/line.js";
import { money, num } from "../money.js";
import { esc } from "../widgets/bits.js";
import { BENCHMARKS } from "../../data/benchmarks.js";

function read(query) {
  const extra = Math.max(0, Math.min(500, Math.round(Number(query.extra) || 0)));
  const method = query.method === "avalanche" ? "avalanche" : "snowball";
  return { extra, method };
}

function when(plan) {
  return plan.done ? plan.payoff.label : "Past 50 years";
}

export function render(root, query) {
  const state = snapshot();
  const view = read(query);
  const pack = comparePayoff(state.debts, view.extra);
  const chosen = view.method === "avalanche" ? pack.avalanche : pack.snowball;
  const saved = view.method === "avalanche" ? pack.savedAva : pack.savedSnow;
  const fed = BENCHMARKS.find((row) => row.id === "fed-credit-card-apr");
  const mins = state.debts.reduce((total, debt) => total + debt.minimum, 0);
  const chart = lineChart([
    { color: "#8a7560", points: pack.minimum.points },
    { color: view.method === "avalanche" ? "#16423c" : "#b4652f", points: chosen.points },
  ]);
  root.innerHTML = `
    <div class="page-head"><div><h1>Debt payoff</h1><p>Example balances · planner starts December 2026 · extra on top of ${money(mins)} of minimums</p></div></div>
    <article class="card" style="margin-bottom:8px">
      <label for="extra">Extra payment each month: <strong id="extra-label">${money(view.extra)}</strong></label>
      <input id="extra" type="range" min="0" max="500" step="10" value="${view.extra}" style="width:100%">
      <div class="chip-row">
        <button type="button" class="chip ${view.method === "snowball" ? "on" : ""}" data-method="snowball" aria-pressed="${view.method === "snowball"}">Snowball · smallest balance</button>
        <button type="button" class="chip ${view.method === "avalanche" ? "on" : ""}" data-method="avalanche" aria-pressed="${view.method === "avalanche"}">Avalanche · highest APR</button>
      </div>
    </article>
    <section class="compare">
      <article class="card"><h2>Minimums only</h2><p class="v nums">${when(pack.minimum)}</p><p class="mini">Interest ${money(pack.minimum.interest)}</p></article>
      <article class="card"><h2>Snowball</h2><p class="v nums">${when(pack.snowball)}</p><p class="mini">Interest ${money(pack.snowball.interest)} · saves ${money(pack.savedSnow)}</p></article>
      <article class="card"><h2>Avalanche</h2><p class="v nums">${when(pack.avalanche)}</p><p class="mini">Interest ${money(pack.avalanche.interest)} · saves ${money(pack.savedAva)}</p></article>
    </section>
    <article class="card" style="margin-top:8px">
      <h2>${view.method === "avalanche" ? "Avalanche" : "Snowball"} balance with ${money(view.extra)} extra</h2>
      <p class="mini">Selected plan pays off ${when(chosen)} and saves ${money(saved)} of interest versus minimums. The gray line is minimums only.</p>
      ${chart}
    </article>
    <article class="card" style="margin-top:8px">
      <h2>Balances on the example</h2>
      <table><thead><tr><th>Debt</th><th class="num">Balance</th><th class="num">APR</th><th class="num">Minimum</th></tr></thead>
      <tbody>${state.debts.map((debt) => `<tr><td>${esc(debt.label)}<div class="mini">${esc(debt.note)}</div></td><td class="num">${money(debt.balance)}</td><td class="num">${num(debt.apr, 2)}%</td><td class="num">${money(debt.minimum)}</td></tr>`).join("")}</tbody></table>
      <p class="source">The example Visa APR is not the national rate. Accounts assessed interest averaged ${num(fed.value, 2)}% APR in ${fed.period} (${esc(fed.source)}).</p>
    </article>`;
  const slider = root.querySelector("#extra");
  const label = root.querySelector("#extra-label");
  slider.addEventListener("input", () => {
    label.textContent = money(slider.value);
    const href = `#/debt?extra=${slider.value}&method=${view.method}`;
    history.replaceState(null, "", href);
  });
  slider.addEventListener("change", () => {
    location.hash = `#/debt?extra=${slider.value}&method=${view.method}`;
  });
  root.querySelectorAll("[data-method]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = `#/debt?extra=${slider.value}&method=${button.dataset.method}`;
    });
  });
}
