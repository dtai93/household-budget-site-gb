import { snapshot, setPlanned } from "../store.js";
import { monthMath } from "../budget-math.js";
import { money, pct, sum } from "../money.js";
import { esc } from "../widgets/bits.js";
import { shortName } from "../widgets/home.js";

function share(rows, income, test) {
  const amount = sum(rows.filter(test), (row) => row.amount);
  return { amount, ratio: income ? amount / income : 0 };
}

export function render(root) {
  const state = snapshot();
  const math = monthMath(state.income, state.plan, state.transactions);
  const needs = share(math.rows, state.income, (row) => row.group === "fixed" || row.group === "everyday");
  const wants = share(math.rows, state.income, (row) => row.group === "fun");
  const future = share(math.rows, state.income, (row) => row.group === "future");
  const banner = math.toAssign === 0 ? "" : " warn";
  const groups = state.groups.map((group) => {
    const rows = math.rows.filter((row) => row.group === group.id);
    const body = rows.map((row) => {
      const width = row.amount > 0 ? Math.min(100, (row.spent / row.amount) * 100) : 0;
      return `<div class="plan-row">
        <span>${esc(shortName(row.id, row.label))}</span>
        <input type="number" min="0" step="1" data-id="${esc(row.id)}" value="${row.amount}" aria-label="Planned ${esc(row.label)}">
        <span class="money">${money(row.spent)}</span>
        <span class="money ${row.over ? "bar-fig over" : ""}">${money(row.left)}</span>
        <span class="meter" title="${esc(money(row.spent))} of ${esc(money(row.amount))}"><i class="${row.over ? "over" : ""}" style="width:${width}%"></i></span>
      </div>`;
    }).join("");
    return `<h3 class="group-h">${esc(group.label)}</h3>${body}`;
  }).join("");
  root.innerHTML = `
    <div class="page-head"><div><h1>Zero-based plan</h1><p>November 2026 · ${esc(state.name)} · every planned dollar has a job</p></div></div>
    <div class="banner${banner}"><strong>To assign: ${money(math.toAssign)}</strong><span>Planned ${money(math.planned)} of ${money(state.income)} take-home</span></div>
    <article class="card" style="margin-bottom:8px">
      <h2>50 / 30 / 20 on this plan</h2>
      <p class="mini">Needs ${pct(needs.ratio)} (${money(needs.amount)}) · Wants ${pct(wants.ratio)} (${money(wants.amount)}) · Saving and debt ${pct(future.ratio)} (${money(future.amount)}). The guide is 50% needs, 30% wants, 20% saving. This household's mortgage and after-school care sit in needs, so needs run hotter than 50% and wants run cooler.</p>
    </article>
    <article class="card">
      <div class="plan-row"><strong>Category</strong><strong>Planned</strong><strong>Spent</strong><strong>Left</strong><strong>Used</strong></div>
      ${groups}
    </article>
    <p class="source">Edits stay in this browser. Reset to example is in the footer. Spent comes from the November ledger.</p>`;
  root.querySelectorAll("input[data-id]").forEach((input) => {
    input.addEventListener("change", () => setPlanned(input.dataset.id, input.value));
  });
}
