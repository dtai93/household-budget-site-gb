// Snowball and avalanche schedules. Payments start December 2026.
// November's payments are already in the example ledger and are not replayed.
// When a balance hits zero, its minimum joins the extra on later months.

import { round2 } from "./money.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MAX_MONTHS = 600;

function orderOf(debts, method) {
  const list = debts.map((debt) => ({
    id: debt.id,
    label: debt.label,
    balance: Number(debt.balance) || 0,
    apr: Number(debt.apr) || 0,
    minimum: Number(debt.minimum) || 0,
  }));
  if (method === "avalanche") {
    list.sort((a, b) => b.apr - a.apr || a.balance - b.balance);
  } else {
    list.sort((a, b) => a.balance - b.balance || b.apr - a.apr);
  }
  return list;
}

function payoffDate(payments) {
  const index = 2026 * 12 + 11 + Math.max(0, payments - 1);
  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;
  return { year, month, label: MONTHS[month - 1] + " " + year };
}

export function payoff(debts, extra, method) {
  const items = orderOf(debts, method === "avalanche" ? "avalanche" : "snowball");
  const points = [round2(items.reduce((total, debt) => total + debt.balance, 0))];
  let interest = 0;
  let month = 0;
  let rollover = 0;
  const retired = new Set();
  while (items.some((debt) => debt.balance > 0.01) && month < MAX_MONTHS) {
    month += 1;
    for (const debt of items) {
      if (debt.balance <= 0.01) continue;
      const charge = debt.balance * (debt.apr / 100 / 12);
      debt.balance += charge;
      interest += charge;
    }
    for (const debt of items) {
      if (debt.balance <= 0) continue;
      debt.balance -= Math.min(debt.balance, debt.minimum);
    }
    let pool = Math.max(0, Number(extra) || 0) + rollover;
    for (const debt of items) {
      if (debt.balance <= 0.01 || pool <= 0) continue;
      const pay = Math.min(debt.balance, pool);
      debt.balance -= pay;
      pool -= pay;
    }
    for (const debt of items) {
      if (debt.balance <= 0.05 && !retired.has(debt.id)) {
        debt.balance = 0;
        retired.add(debt.id);
        rollover += debt.minimum;
      }
    }
    points.push(round2(items.reduce((total, debt) => total + debt.balance, 0)));
  }
  const done = points[points.length - 1] <= 0.05;
  return {
    method: method === "avalanche" ? "avalanche" : "snowball",
    months: done ? month : null,
    interest: round2(interest),
    payoff: done ? payoffDate(month) : null,
    points,
    done,
  };
}

export function comparePayoff(debts, extra) {
  const minimum = payoff(debts, 0, "avalanche");
  const snowball = payoff(debts, extra, "snowball");
  const avalanche = payoff(debts, extra, "avalanche");
  return {
    minimum,
    snowball,
    avalanche,
    savedSnow: round2(minimum.interest - snowball.interest),
    savedAva: round2(minimum.interest - avalanche.interest),
  };
}
