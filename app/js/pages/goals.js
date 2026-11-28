import { snapshot, addTransaction } from "../store.js";
import { essentialMonthly, goalPace, categoryRows } from "../budget-math.js";
import { money, num } from "../money.js";
import { esc } from "../widgets/bits.js";

const CATEGORY = { emergency: "emergency", "roth-2026": "roth", repairs: "repairs" };

function ring(ratio) {
  const circ = 2 * Math.PI * 28;
  const dash = Math.max(0, Math.min(1, ratio)) * circ;
  const label = Math.round(ratio * 100) + "%";
  return `<svg class="ring" viewBox="0 0 72 72" aria-label="${label} funded"><circle cx="36" cy="36" r="28" fill="none" stroke="#e7dccb" stroke-width="8"></circle><circle cx="36" cy="36" r="28" fill="none" stroke="#16423c" stroke-width="8" stroke-dasharray="${dash.toFixed(1)} ${(circ - dash).toFixed(1)}" transform="rotate(-90 36 36)"></circle><text x="36" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#16423c">${label}</text></svg>`;
}

export function render(root) {
  const state = snapshot();
  const rows = categoryRows(state.plan, state.transactions);
  const essentials = essentialMonthly(state.plan);
  const cards = state.goals.map((goal) => {
    const category = CATEGORY[goal.id];
    const added = rows.find((row) => row.id === category)?.spent || 0;
    const saved = goal.saved + added;
    const pace = goalPace(saved, goal.target, goal.targetDate);
    const ratio = goal.target ? saved / goal.target : 0;
    return `<article class="card goal">
      ${ring(ratio)}
      <div>
        <h2>${esc(goal.label)}</h2>
        <p class="mini">${money(saved)} saved of ${money(goal.target)} by ${esc(goal.targetDate)}. ${money(pace.perMonth)} a month for ${pace.months} months covers the remaining ${money(pace.remain)}.</p>
        <p class="mini">${esc(goal.note)}</p>
        <form class="form" data-cat="${esc(category)}" data-label="${esc(goal.label)}">
          <input name="amount" type="number" min="1" step="1" placeholder="Dollars to add" aria-label="Add to ${esc(goal.label)}" required>
          <button type="submit">Add to goal</button>
        </form>
      </div>
    </article>`;
  }).join("");
  const emergency = state.goals.find((goal) => goal.id === "emergency");
  const emergencySaved = emergency.saved + (rows.find((row) => row.id === "emergency")?.spent || 0);
  const months = essentials ? emergencySaved / essentials : 0;
  root.innerHTML = `
    <div class="page-head"><div><h1>Goals</h1><p>Example household · balances before November, plus this month's transfers</p></div></div>
    <section class="stats">
      <article class="stat good"><p class="k">Emergency months covered</p><p class="v">${num(months, 1)}</p><p class="s">${money(emergencySaved)} ÷ ${money(essentials)} of planned essentials</p></article>
      <article class="stat"><p class="k">Essentials / month</p><p class="v">${money(essentials)}</p><p class="s">Housing, utilities, insurance, phone, care, food, gas, health</p></article>
      <article class="stat"><p class="k">Three-month target</p><p class="v">${money(essentials * 3)}</p><p class="s">Matches the emergency goal near ${money(emergency.target)}</p></article>
      <article class="stat"><p class="k">Still to fund</p><p class="v">${money(Math.max(0, emergency.target - emergencySaved))}</p><p class="s">Emergency goal only</p></article>
    </section>
    <div class="grid-2">${cards}</div>
    <p class="source">Adding to a goal writes a November 28 example transaction in that category. Saved on the goal starts from the balance before this month.</p>`;
  root.querySelectorAll("form[data-cat]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const amount = new FormData(form).get("amount");
      addTransaction({
        date: "2026-11-28",
        payee: "Added to " + form.dataset.label,
        category: form.dataset.cat,
        amount,
        account: "Savings",
        note: "Added from the goals page",
      });
    });
  });
}
