import { snapshot, billIsPaid, setBillPaid } from "../store.js";
import { money, sum } from "../money.js";
import { esc } from "../widgets/bits.js";

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function itemsOf(state) {
  const bills = state.bills.map((bill) => ({
    key: bill.payee,
    label: bill.payee,
    amount: bill.amount,
    dueDay: bill.dueDay,
    autopay: Boolean(bill.autopay),
  }));
  const debtKey = { card: "Example Visa payment", auto: "Civic Loan Servicing", dental: "Brightside Dental" };
  const debts = state.debts.map((debt) => ({
    key: debtKey[debt.id] || debt.label,
    label: debt.label,
    amount: debt.minimum,
    dueDay: debt.dueDay,
    autopay: debt.id === "auto",
  }));
  return bills.concat(debts).map((item) => ({
    ...item,
    paid: billIsPaid(item.key, state.transactions),
  }));
}

export function render(root) {
  const state = snapshot();
  const items = itemsOf(state);
  const due = sum(items, (item) => item.amount);
  const unpaid = sum(items.filter((item) => !item.paid), (item) => item.amount);
  const first = new Date(2026, 10, 1).getDay();
  const days = new Date(2026, 11, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i += 1) cells.push(`<div class="day"></div>`);
  for (let day = 1; day <= days; day += 1) {
    const here = items.filter((item) => item.dueDay === day);
    const bits = here.map((item) => `<em class="${item.paid ? "" : "bar-fig over"}">${esc(item.label.split(" ")[0])} ${money(item.amount)}</em>`).join("");
    cells.push(`<div class="day"><strong>${day}</strong>${bits}</div>`);
  }
  root.innerHTML = `
    <div class="page-head"><div><h1>Bills</h1><p>November 2026 · due ${money(due)} · unpaid ${money(unpaid)}</p></div></div>
    <section class="stats">
      <article class="stat"><p class="k">Due · Nov 2026</p><p class="v">${money(due)}</p><p class="s">Example bills plus debt minimums</p></article>
      <article class="stat ${unpaid > 0 ? "bad" : "good"}"><p class="k">Unpaid</p><p class="v">${money(unpaid)}</p><p class="s">${items.filter((item) => item.paid).length} of ${items.length} marked paid</p></article>
      <article class="stat"><p class="k">Autopay</p><p class="v">${items.filter((item) => item.autopay).length}</p><p class="s">Fixed drafts from checking</p></article>
      <article class="stat"><p class="k">Still to send</p><p class="v">${items.filter((item) => !item.paid).length}</p><p class="s">Toggle a row if you paid it</p></article>
    </section>
    <div class="cal" style="margin-bottom:8px">${DOW.map((name) => `<div class="dow">${name}</div>`).join("")}${cells.join("")}</div>
    <article class="card">
      <h2>November due list</h2>
      <ul class="list" id="due-list">${items.slice().sort((a, b) => a.dueDay - b.dueDay).map((item) => `<li>
        <span>Day ${item.dueDay} · ${esc(item.label)} ${item.autopay ? '<span class="tag">Autopay</span>' : ""}</span>
        <span><span class="money">${money(item.amount)}</span>
        <button type="button" class="chip ${item.paid ? "on" : ""}" data-key="${esc(item.key)}" aria-pressed="${item.paid}">${item.paid ? "Paid" : "Unpaid"}</button></span>
      </li>`).join("")}</ul>
    </article>
    <p class="source">Paid starts from a matching November transaction. Autopay is an example-household flag on fixed drafts, not a bank feed.</p>`;
  root.querySelectorAll("button[data-key]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.key;
      const current = items.find((item) => item.key === key);
      setBillPaid(key, !current.paid);
    });
  });
}
