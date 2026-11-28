// Plan versus actual for one month. Pure functions: no DOM, no storage.
// Savings are the emergency, Roth, and repairs transfers. Debt paydown is
// its own line and is not counted in the savings rate.

import { round2, sum } from "./money.js";

export const AS_OF = "2026-11-28";
const SAVINGS = ["emergency", "roth", "repairs"];

export function categoryRows(plan, transactions) {
  const spent = Object.create(null);
  for (const tx of transactions) {
    spent[tx.category] = (spent[tx.category] || 0) + Number(tx.amount);
  }
  return plan.map((row) => {
    const actual = round2(spent[row.id] || 0);
    const left = round2(row.amount - actual);
    return { ...row, spent: actual, left, over: left < -0.004 };
  });
}

export function monthMath(income, plan, transactions, asOf = AS_OF) {
  const rows = categoryRows(plan, transactions);
  const planned = sum(rows, (row) => row.amount);
  const spent = sum(rows, (row) => row.spent);
  const [year, month, day] = asOf.split("-").map(Number);
  const daysInMonth = new Date(year, month, 0).getDate();
  const daysLeft = Math.max(0, daysInMonth - day);
  const spentToDate = sum(
    transactions.filter((tx) => tx.date <= asOf),
    (tx) => tx.amount,
  );
  const left = round2(income - spent);
  const saved = sum(
    rows.filter((row) => SAVINGS.includes(row.id)),
    (row) => row.spent,
  );
  const needs = sum(
    rows.filter((row) => row.group === "fixed" || row.group === "everyday"),
    (row) => row.spent,
  );
  const wants = sum(rows.filter((row) => row.group === "fun"), (row) => row.spent);
  const future = sum(rows.filter((row) => row.group === "future"), (row) => row.spent);
  return {
    rows,
    planned,
    spent,
    toAssign: round2(income - planned),
    left,
    daysLeft,
    spentToDate,
    writtenAhead: round2(spent - spentToDate),
    safePerDay: daysLeft ? round2(left / daysLeft) : left,
    saved,
    savingsRate: income ? saved / income : 0,
    needs,
    wants,
    future,
    needsPct: income ? needs / income : 0,
    wantsPct: income ? wants / income : 0,
    futurePct: income ? future / income : 0,
    overCount: rows.filter((row) => row.over).length,
    asOf,
    daysInMonth,
  };
}

export function groupRollup(rows, groups) {
  return groups.map((group) => {
    const items = rows.filter((row) => row.group === group.id);
    return {
      ...group,
      planned: sum(items, (row) => row.amount),
      spent: sum(items, (row) => row.spent),
    };
  });
}

export function monthsUntil(fromIso, targetIso) {
  const [fromYear, fromMonth] = fromIso.split("-").map(Number);
  const [toYear, toMonth] = targetIso.split("-").map(Number);
  return Math.max(1, (toYear - fromYear) * 12 + (toMonth - fromMonth));
}

export function goalPace(savedNow, target, targetDate, asOf = AS_OF) {
  const remain = round2(Math.max(0, target - savedNow));
  const months = monthsUntil(asOf, targetDate);
  return { remain, months, perMonth: round2(remain / months) };
}

const ESSENTIALS = [
  "mortgage", "utilities", "car-insurance", "phone-internet",
  "after-school", "groceries", "gasoline", "health",
];

export function essentialMonthly(plan) {
  return sum(
    plan.filter((row) => ESSENTIALS.includes(row.id)),
    (row) => row.amount,
  );
}
