import { snapshot } from "../store.js";
import { monthMath, groupRollup } from "../budget-math.js";
import { money, pct } from "../money.js";
import { donutChart } from "../charts/donut.js";
import { barChart } from "../charts/bars.js";
import { stat, esc } from "../widgets/bits.js";
import { homeAlerts, upcomingItems, dayLabel, shortName } from "../widgets/home.js";
import { BENCHMARKS } from "../../data/benchmarks.js";

const COLOR = { fixed: "#16423c", everyday: "#b4652f", future: "#2f6f62", fun: "#c47b32" };
const GOAL_CAT = { emergency: "emergency", "roth-2026": "roth", repairs: "repairs" };

function goalStrip(state, rows) {
  return state.goals.map((goal) => {
    const spent = rows.find((row) => row.id === GOAL_CAT[goal.id])?.spent || 0;
    const saved = goal.saved + spent;
    const ratio = goal.target ? Math.max(0, Math.min(1, saved / goal.target)) : 0;
    return `<div><strong>${esc(goal.label)}</strong> ${pct(ratio)}<div class="meter"><i style="width:${Math.round(ratio * 100)}%"></i></div><span class="mini">${money(saved)} of ${money(goal.target)}</span></div>`;
  }).join("");
}

export function render(root) {
  const state = snapshot();
  const math = monthMath(state.income, state.plan, state.transactions);
  const groups = groupRollup(math.rows, state.groups);
  const slices = groups.map((group) => ({
    label: group.label, value: group.spent, color: COLOR[group.id] || "#16423c",
  }));
  const bars = math.rows.map((row) => ({
    label: shortName(row.id, row.label),
    plan: row.amount,
    spent: row.spent,
    planLabel: money(row.amount),
    spentLabel: money(row.spent),
  }));
  const mid = Math.ceil(bars.length / 2);
  const alerts = homeAlerts(math, BENCHMARKS);
  const upcoming = upcomingItems(state);
  const recent = state.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4);
  const leftTone = math.left < 0 ? "bad" : "good";
  root.innerHTML = `
    <section class="stats">
      ${stat("Take-home · Nov 2026", money(state.income), "Example household", "good")}
      ${stat("Planned · Nov 2026", money(math.planned), math.toAssign === 0 ? "To assign $0.00" : "To assign " + money(math.toAssign), math.toAssign === 0 ? "good" : "bad")}
      ${stat("Spent · Nov 2026", money(math.spent), math.overCount + " categories over plan", math.overCount ? "bad" : "good")}
      ${stat("Left to spend", money(math.left), "Take-home minus spent", leftTone)}
      ${stat("Savings rate", pct(math.savingsRate), money(math.saved) + " to emergency, Roth, repairs")}
      ${stat("Safe to spend / day", money(math.safePerDay), math.daysLeft + " days after Nov 28", math.safePerDay < 0 ? "bad" : "good")}
      ${stat("Needs share", pct(math.needsPct), money(math.needs) + " fixed + everyday")}
      ${stat("Wants share", pct(math.wantsPct), money(math.wants) + " fun and giving")}
    </section>
    <p class="source">Example household ledger, November 2026. Not a national average. Savings rate uses emergency, Roth IRA, and repairs transfers only.</p>
    <div class="grid-2">
      <article class="card">
        <h2>Where the money went</h2>
        <div class="chart-row">
          ${donutChart(slices, ["Spent", money(math.spent)])}
          <ul class="legend">${groups.map((group) => `<li><span><i class="swatch" style="background:${COLOR[group.id]}"></i>${esc(group.label)}</span><span class="money">${money(group.spent)}</span></li>`).join("")}</ul>
        </div>
      </article>
      <article class="card">
        <h2>Plan vs actual</h2>
        <div class="grid-2">
          ${barChart(bars.slice(0, mid))}
          ${barChart(bars.slice(mid))}
        </div>
        <p class="source">Green is on plan. Brick means spent more than the November plan. <a href="#/plan">Edit the plan</a></p>
      </article>
    </div>
    <section class="card goal-line">
      <h2>Savings goals <a href="#/goals">Open goals</a></h2>
      <div class="goal-cols">${goalStrip(state, math.rows)}</div>
    </section>
    <div class="grid-3">
      <article class="card">
        <h2>What to look at</h2>
        ${alerts.map((item) => `<div class="alert"><strong>${esc(item.title)}</strong><p>${esc(item.body)}</p></div>`).join("")}
      </article>
      <article class="card">
        <h2>Due in the next 14 days</h2>
        <ul class="list">${upcoming.map((item) => `<li><span>${esc(dayLabel(item.due))} · ${esc(item.label)} <span class="tag">${esc(item.kind)}</span></span><span class="money">${money(item.amount)}</span></li>`).join("")}</ul>
        <p class="source"><a href="#/bills">Bills calendar</a></p>
      </article>
      <article class="card">
        <h2>Recent transactions</h2>
        <ul class="list">${recent.map((tx) => `<li><span>${esc(tx.date.slice(5))} · ${esc(tx.payee)}</span><span class="money">${money(tx.amount)}</span></li>`).join("")}</ul>
        <p class="source"><a href="#/transactions">Full ledger</a> · ${state.transactions.length} rows</p>
      </article>
    </div>`;
}
