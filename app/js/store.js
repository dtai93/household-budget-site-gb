// Example household plus edits kept in localStorage.
// A fresh browser (the screenshot run) has no edits, so the example shows.

import { HOUSEHOLD } from "../data/household.js";
import { TRANSACTIONS } from "../data/transactions.js";
import { round2 } from "./money.js";

const KEY = "copper-jar-v1";
const listeners = new Set();

function emptyEdits() {
  return { plan: {}, extra: [], paid: {} };
}

function readEdits() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyEdits();
    const data = JSON.parse(raw);
    return {
      plan: data.plan && typeof data.plan === "object" ? data.plan : {},
      extra: Array.isArray(data.extra) ? data.extra : [],
      paid: data.paid && typeof data.paid === "object" ? data.paid : {},
    };
  } catch (err) {
    return emptyEdits();
  }
}

let edits = readEdits();

function notify() {
  for (const fn of listeners) fn();
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(edits));
  notify();
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function snapshot() {
  const plan = HOUSEHOLD.plan.map((row) => ({
    ...row,
    amount: Object.prototype.hasOwnProperty.call(edits.plan, row.id)
      ? round2(edits.plan[row.id])
      : row.amount,
  }));
  const transactions = TRANSACTIONS.concat(edits.extra).map((row) => ({ ...row }));
  return {
    label: HOUSEHOLD.label,
    name: HOUSEHOLD.name,
    place: HOUSEHOLD.place,
    adults: HOUSEHOLD.adults,
    children: HOUSEHOLD.children,
    month: HOUSEHOLD.month,
    income: HOUSEHOLD.monthlyTakeHome,
    earners: HOUSEHOLD.earners,
    note: HOUSEHOLD.note,
    groups: HOUSEHOLD.groups,
    plan,
    transactions,
    bills: HOUSEHOLD.bills.map((bill) => ({ ...bill })),
    debts: HOUSEHOLD.debts.map((debt) => ({ ...debt })),
    goals: HOUSEHOLD.goals.map((goal) => ({ ...goal })),
    paid: { ...edits.paid },
  };
}

export function setPlanned(id, amount) {
  const n = round2(amount);
  if (!Number.isFinite(n) || n < 0 || n > 100000) return;
  edits.plan[id] = n;
  save();
}

export function addTransaction(tx) {
  const amount = round2(tx.amount);
  if (!tx.payee || !tx.category || !tx.date || !(amount > 0) || amount > 100000) return;
  edits.extra.push({
    date: String(tx.date),
    payee: String(tx.payee).slice(0, 80),
    category: String(tx.category),
    amount,
    account: String(tx.account || "Checking"),
    note: String(tx.note || "Added in Copper Jar").slice(0, 140),
  });
  save();
}

export function setBillPaid(payee, paid) {
  edits.paid[payee] = Boolean(paid);
  save();
}

export function billIsPaid(payee, transactions) {
  if (Object.prototype.hasOwnProperty.call(edits.paid, payee)) return Boolean(edits.paid[payee]);
  return transactions.some((tx) => tx.payee === payee);
}

export function resetExample() {
  edits = emptyEdits();
  localStorage.removeItem(KEY);
  notify();
}
