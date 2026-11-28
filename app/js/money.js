// Format money and percents for Copper Jar. Example amounts and published
// figures both pass through here so the site uses one unit style.

export function round2(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return 0;
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

export function sum(rows, pick) {
  let total = 0;
  for (const row of rows) total += Number(pick(row)) || 0;
  return round2(total);
}

export function money(n) {
  const v = round2(n);
  const body = Math.abs(v).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return (v < 0 ? "−$" : "$") + body;
}

export function moneyPlain(n) {
  const v = round2(n);
  return (v < 0 ? "-" : "") + Math.abs(v).toFixed(2);
}

export function pct(ratio, digits = 1) {
  const v = Number(ratio) || 0;
  const body = (Math.abs(v) * 100).toFixed(digits);
  return (v < 0 ? "−" : "") + body + "%";
}

export function num(n, digits = 2) {
  const v = Number(n) || 0;
  return (v < 0 ? "−" : "") + Math.abs(v).toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
