import { snapshot } from "../store.js";
import { categoryRows } from "../budget-math.js";
import { barChart } from "../charts/bars.js";
import { money, num } from "../money.js";
import { esc } from "../widgets/bits.js";
import { BENCHMARKS } from "../../data/benchmarks.js";

const PAIRS = [
  { ids: ["groceries"], bench: "ces-food-at-home", label: "Groceries", note: "Food at home. A BLS consumer unit is smaller than this family of four." },
  { ids: ["eating-out"], bench: "ces-food-away", label: "Eating out", note: "Food away from home." },
  { ids: ["mortgage"], bench: "ces-housing", label: "Mortgage", note: "BLS housing includes shelter, utilities, operations, supplies, and furnishings." },
  { ids: ["utilities"], bench: "ces-utilities", label: "Utilities", note: "Already inside BLS housing. The example tracks utilities apart from the mortgage." },
  { ids: ["gasoline", "car-insurance", "auto-loan"], bench: "ces-transport", label: "Gas, cover, loan", note: "Not the full transportation basket. BLS includes vehicle purchases." },
  { ids: ["health"], bench: "ces-healthcare", label: "Health", note: "Out of pocket only. BLS healthcare includes insurance premiums." },
  { ids: ["fun"], bench: "ces-entertainment", label: "Fun", note: "Nearest BLS group, not the same basket." },
  { ids: ["giving"], bench: "ces-cash-contributions", label: "Giving", note: "Cash contributions to people and groups outside the household." },
];

function byId(list, id) {
  return list.find((row) => row.id === id);
}

export function render(root) {
  const state = snapshot();
  const rows = categoryRows(state.plan, state.transactions);
  const spentOf = (ids) => ids.reduce((total, id) => total + (rows.find((row) => row.id === id)?.spent || 0), 0);
  const compared = PAIRS.map((pair) => {
    const bench = byId(BENCHMARKS, pair.bench);
    const ours = spentOf(pair.ids);
    const avgMonth = bench.value / 12;
    return { ...pair, bench, ours, avgMonth };
  });
  const bars = compared.map((row) => ({
    label: row.label,
    plan: row.avgMonth,
    spent: row.ours,
    planLabel: money(row.avgMonth),
    spentLabel: money(row.ours),
  }));
  const food = ["usda-thrifty-family4", "usda-low-family4", "usda-moderate-family4", "usda-liberal-family4"].map((id) => byId(BENCHMARKS, id));
  const groceries = spentOf(["groceries"]);
  const foodBars = food.map((plan) => ({
    label: plan.label.replace("USDA ", "").replace(", family of four", "").replace(", reference family of four", ""),
    plan: plan.value,
    spent: groceries,
    planLabel: money(plan.value),
    spentLabel: money(groceries),
  }));
  const cpi = BENCHMARKS.filter((row) => row.id.startsWith("cpi-"));
  const rates = ["fdic-savings", "fdic-money-market", "fdic-cd-12-month", "fed-credit-card-apr"].map((id) => byId(BENCHMARKS, id));
  const limits = ["irs-401k-deferral", "irs-ira-limit", "irs-hsa-self", "irs-hsa-family", "hhs-poverty-4"].map((id) => byId(BENCHMARKS, id));
  root.innerHTML = `
    <div class="page-head"><div><h1>How this household compares</h1><p>Example November 2026 spending next to published US figures. Different baskets stay labelled.</p></div></div>
    <article class="card">
      <h2>November example vs 2025 BLS average, per month</h2>
      <p class="mini">Copper bar is the example month. The black tick is the 2025 BLS average divided by 12. Above that tick is not the same thing as over budget.</p>
      ${barChart(bars, true)}
      <table><thead><tr><th>Example line</th><th class="num">Nov 2026</th><th class="num">BLS / month</th><th>Why the columns differ</th></tr></thead>
      <tbody>${compared.map((row) => `<tr><td>${esc(row.label)}</td><td class="num">${money(row.ours)}</td><td class="num">${money(row.avgMonth)}</td><td class="mini">${esc(row.note)} <a href="${esc(row.bench.source_url)}" target="_blank" rel="noopener">BLS CES, ${esc(row.bench.period)}</a></td></tr>`).join("")}</tbody></table>
      <p class="source">U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys, 2025. The monthly column is that annual average divided by 12.</p>
    </article>
    <div class="grid-2" style="margin-top:8px">
      <article class="card">
        <h2>Groceries vs USDA food plans</h2>
        <p class="mini">Example groceries ${money(groceries)} in November 2026. Plans are October 2026, family of four, food at home.</p>
        ${barChart(foodBars, true)}
        <ul class="list">${food.map((plan) => `<li><span>${esc(plan.label)}</span><span class="money">${money(plan.value)}</span></li>`).join("")}</ul>
        <p class="source">${esc(food[1].source)}, ${esc(food[1].period)}. Thrifty is the published family total. The other three totals are sums of the published age-sex rows. <a href="${esc(food[1].source_url)}" target="_blank" rel="noopener">USDA plans</a></p>
      </article>
      <article class="card">
        <h2>CPI, 12-month change</h2>
        <table><thead><tr><th>Series</th><th class="num">Change</th><th>Period</th></tr></thead>
        <tbody>${cpi.map((row) => `<tr><td>${esc(row.label.replace("CPI-U ", ""))}</td><td class="num">${num(row.value, 1)}%</td><td class="mini">${esc(row.period)}</td></tr>`).join("")}</tbody></table>
        <p class="source">Computed from published CPI-U index levels (not seasonally adjusted). October 2025 indexes were not collected, so most series use September 2026. <a href="https://www.bls.gov/news.release/cpi.nr0.htm" target="_blank" rel="noopener">BLS CPI</a></p>
      </article>
    </div>
    <div class="grid-2" style="margin-top:8px">
      <article class="card"><h2>Deposit yields and card APR</h2><ul class="list">${rates.map((row) => `<li><span>${esc(row.label)}<div class="mini">${esc(row.period)}</div></span><span class="money">${num(row.value, 2)}%</span></li>`).join("")}</ul><p class="source">These are yields and an APR, not this household's savings rate. The example set aside emergency, Roth, and repairs transfers; that rate is on the dashboard. <a href="${esc(rates[0].source_url)}" target="_blank" rel="noopener">FDIC</a></p></article>
      <article class="card"><h2>Limits a plan can bump into</h2><ul class="list">${limits.map((row) => `<li><span>${esc(row.label)}<div class="mini">${esc(row.period)}</div></span><span class="money">${money(row.value)}</span></li>`).join("")}</ul><p class="source">The example Roth goal is under the IRA limit on purpose. Poverty guideline is for a household of four in the 48 states and DC. <a href="${esc(limits[1].source_url)}" target="_blank" rel="noopener">IRS limits</a></p></article>
    </div>`;
}
