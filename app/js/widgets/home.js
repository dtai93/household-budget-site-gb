import { money } from "../money.js";

const SHORT = {
  mortgage: "Mortgage",
  utilities: "Utilities",
  "car-insurance": "Car insurance",
  "phone-internet": "Phone & net",
  "after-school": "After-school",
  "auto-loan": "Auto loan",
  groceries: "Groceries",
  gasoline: "Gasoline",
  supplies: "Supplies",
  health: "Health",
  kids: "Kids",
  emergency: "Emergency",
  roth: "Roth IRA",
  repairs: "Repairs",
  "debt-paydown": "Debt paydown",
  "eating-out": "Eating out",
  fun: "Fun",
  giving: "Giving",
};

export function shortName(id, label) {
  return SHORT[id] || label;
}

function bench(list, id) {
  return list.find((row) => row.id === id);
}

export function homeAlerts(math, benches) {
  const byId = Object.fromEntries(math.rows.map((row) => [row.id, row]));
  const groc = byId.groceries;
  const eat = byId["eating-out"];
  const moderate = bench(benches, "usda-moderate-family4");
  const low = bench(benches, "usda-low-family4");
  const away = bench(benches, "ces-food-away");
  const gap = groc.over ? "over" : "under";
  const eatGap = eat.over ? "over" : "under";
  return [
    {
      title: `Groceries are ${money(Math.abs(groc.left))} ${gap} the ${money(groc.amount)} plan`,
      body: `Spent ${money(groc.spent)} in November 2026. USDA low-cost plan for a family of four is ${money(low.value)} and moderate is ${money(moderate.value)} (${moderate.period}).`,
    },
    {
      title: `Eating out is ${money(Math.abs(eat.left))} ${eatGap} the ${money(eat.amount)} plan`,
      body: `Food away from home averaged ${money(away.value)} in ${away.period}, about ${money(away.value / 12)} a month. Source: BLS Consumer Expenditure Surveys.`,
    },
    {
      title: math.left < 0 ? `Spending is ${money(Math.abs(math.left))} above November take-home` : `${money(math.left)} of take-home is still unspent`,
      body: `Through ${math.asOf}, ${money(math.spentToDate)} is recorded and ${money(math.writtenAhead)} is already written on the last ${math.daysLeft} days. ${math.overCount} categories are over plan.`,
    },
  ];
}

export function upcomingItems(state) {
  const start = new Date(2026, 10, 28);
  const end = new Date(2026, 11, 12);
  const items = [];
  const push = (day, label, amount, kind) => {
    let due = new Date(2026, 10, day);
    if (due < start) due = new Date(2026, 11, day);
    if (due >= start && due <= end) items.push({ due, label, amount, kind });
  };
  for (const bill of state.bills) push(bill.dueDay, bill.payee, bill.amount, bill.autopay ? "Autopay" : "Bill");
  for (const debt of state.debts) push(debt.dueDay, debt.label + " minimum", debt.minimum, "Debt");
  items.sort((a, b) => a.due - b.due);
  return items;
}

export function dayLabel(date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
