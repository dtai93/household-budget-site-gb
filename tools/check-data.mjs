// Checks Copper Jar data files. Run from the repo root:
//   node tools/check-data.mjs

import { BENCHMARKS } from "../app/data/benchmarks.js";
import { HOUSEHOLD } from "../app/data/household.js";
import { TRANSACTIONS } from "../app/data/transactions.js";
import { GUIDES } from "../app/data/guides.js";

let failed = 0;
function bad(msg) {
  failed += 1;
  console.error("FAIL " + msg);
}

const ids = new Set();
for (const b of BENCHMARKS) {
  if (!b.id || ids.has(b.id)) bad("benchmark id " + b.id);
  ids.add(b.id);
  if (!b.source) bad(b.id + " missing source");
  if (!b.source_url) bad(b.id + " missing source_url");
  if (!b.period) bad(b.id + " missing period");
  if (b.value === undefined || b.value === null || Number.isNaN(b.value)) bad(b.id + " missing value");
  if (!b.unit) bad(b.id + " missing unit");
}

const planIds = new Set();
let planSum = 0;
for (const line of HOUSEHOLD.plan) {
  if (planIds.has(line.id)) bad("duplicate plan id " + line.id);
  planIds.add(line.id);
  planSum += line.amount;
}
const earnSum = HOUSEHOLD.earners.reduce((sum, earner) => sum + earner.takeHome, 0);
if (planSum !== HOUSEHOLD.monthlyTakeHome) bad("plan " + planSum + " != take-home " + HOUSEHOLD.monthlyTakeHome);
if (earnSum !== HOUSEHOLD.monthlyTakeHome) bad("earners " + earnSum + " != take-home " + HOUSEHOLD.monthlyTakeHome);

for (const bill of HOUSEHOLD.bills) {
  if (!planIds.has(bill.category)) bad("bill category " + bill.category);
}
for (const txn of TRANSACTIONS) {
  if (!planIds.has(txn.category)) bad("transaction category " + txn.category + " (" + txn.payee + ")");
  if (!(txn.amount > 0)) bad("transaction amount " + txn.payee);
}

for (const guide of GUIDES) {
  for (const id of guide.benchmarkIds) {
    if (!ids.has(id)) bad("guide " + guide.id + " cites " + id);
  }
}

const actual = new Map();
for (const txn of TRANSACTIONS) {
  actual.set(txn.category, (actual.get(txn.category) || 0) + txn.amount);
}

console.log("category\tplan\tactual\tdiff");
for (const line of HOUSEHOLD.plan) {
  const spent = Math.round((actual.get(line.id) || 0) * 100) / 100;
  const diff = Math.round((spent - line.amount) * 100) / 100;
  console.log(line.id + "\t" + line.amount + "\t" + spent + "\t" + diff);
}

if (failed) {
  console.error(failed + " checks failed");
  process.exit(1);
}
console.log(
  "OK benchmarks " + BENCHMARKS.length +
  " plan " + planSum +
  " transactions " + TRANSACTIONS.length +
  " guides " + GUIDES.length
);
