import { snapshot, addTransaction } from "../store.js";
import { money, sum } from "../money.js";
import { esc } from "../widgets/bits.js";
import { shortName } from "../widgets/home.js";

function readQuery(query) {
  return {
    cat: query.cat || "",
    account: query.account || "",
    q: query.q || "",
    sort: query.sort === "asc" ? "asc" : "desc",
  };
}

function writeQuery(next) {
  const params = new URLSearchParams();
  if (next.cat) params.set("cat", next.cat);
  if (next.account) params.set("account", next.account);
  if (next.q) params.set("q", next.q);
  if (next.sort === "asc") params.set("sort", "asc");
  const href = "#/transactions" + (params.toString() ? "?" + params.toString() : "");
  if (location.hash !== href) location.hash = href;
}

export function render(root, query) {
  const state = snapshot();
  const filter = readQuery(query);
  const names = Object.fromEntries(state.plan.map((row) => [row.id, shortName(row.id, row.label)]));
  const accounts = [...new Set(state.transactions.map((tx) => tx.account))];
  const needle = filter.q.trim().toLowerCase();
  const rows = state.transactions.filter((tx) => {
    if (filter.cat && tx.category !== filter.cat) return false;
    if (filter.account && tx.account !== filter.account) return false;
    if (!needle) return true;
    return (tx.payee + " " + (tx.note || "")).toLowerCase().includes(needle);
  }).sort((a, b) => filter.sort === "asc" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
  const total = sum(rows, (tx) => tx.amount);
  const catOptions = state.plan.map((row) => `<option value="${esc(row.id)}" ${row.id === filter.cat ? "selected" : ""}>${esc(names[row.id])}</option>`).join("");
  const accountOptions = accounts.map((name) => `<option ${name === filter.account ? "selected" : ""}>${esc(name)}</option>`).join("");
  root.innerHTML = `
    <div class="page-head"><div><h1>Transactions</h1><p>November 2026 example ledger · ${rows.length} shown · ${money(total)}</p></div></div>
    <form class="filters" id="filters">
      <input name="q" type="search" placeholder="Search payee or note" value="${esc(filter.q)}" aria-label="Search">
      <select name="cat" aria-label="Category"><option value="">All categories</option>${catOptions}</select>
      <select name="account" aria-label="Account"><option value="">All accounts</option>${accountOptions}</select>
      <select name="sort" aria-label="Date sort"><option value="desc" ${filter.sort === "desc" ? "selected" : ""}>Newest first</option><option value="asc" ${filter.sort === "asc" ? "selected" : ""}>Oldest first</option></select>
      <button type="button" class="btn" id="csv">Export CSV</button>
    </form>
    <article class="card" style="margin-bottom:8px">
      <table><thead><tr><th>Date</th><th>Payee</th><th>Category</th><th>Account</th><th class="num">Amount</th></tr></thead>
      <tbody>${rows.map((tx) => `<tr><td>${esc(tx.date)}</td><td>${esc(tx.payee)}<div class="mini">${esc(tx.note || "")}</div></td><td>${esc(names[tx.category] || tx.category)}</td><td>${esc(tx.account)}</td><td class="num">${money(tx.amount)}</td></tr>`).join("")}</tbody></table>
    </article>
    <form class="form card" id="add">
      <input name="date" type="date" value="2026-11-28" required aria-label="Date">
      <input name="payee" required placeholder="Payee" aria-label="Payee">
      <select name="category" aria-label="Category">${state.plan.map((row) => `<option value="${esc(row.id)}">${esc(names[row.id])}</option>`).join("")}</select>
      <input name="amount" type="number" min="0.01" step="0.01" required placeholder="Amount" aria-label="Amount">
      <select name="account" aria-label="Account"><option>Checking</option><option>Visa</option><option>Savings</option></select>
      <input name="note" placeholder="Note" aria-label="Note">
      <button type="submit">Add transaction</button>
    </form>
    <p class="source">Added rows stay in this browser and count on the dashboard. Example rows are labelled example household, not statistics.</p>`;
  const form = root.querySelector("#filters");
  const push = () => writeQuery({
    q: form.q.value, cat: form.cat.value, account: form.account.value, sort: form.sort.value,
  });
  form.addEventListener("change", push);
  form.q.addEventListener("change", push);
  root.querySelector("#csv").addEventListener("click", () => {
    const head = ["date", "payee", "category", "amount", "account", "note"];
    const lines = [head.join(",")].concat(rows.map((tx) => head.map((key) => `"${String(tx[key] ?? "").replaceAll('"', '""')}"`).join(",")));
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "copper-jar-november-2026.csv";
    link.click();
    URL.revokeObjectURL(url);
  });
  root.querySelector("#add").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    addTransaction({
      date: data.get("date"), payee: data.get("payee"), category: data.get("category"),
      amount: data.get("amount"), account: data.get("account"), note: data.get("note"),
    });
  });
}
