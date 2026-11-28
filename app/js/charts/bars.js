// Horizontal plan-versus-actual bars. Over-plan actuals use the brick tone.

function esc(text) {
  return String(text).replace(/[&<>"]/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;",
  }[ch]));
}

export function barChart(rows, neutral) {
  const max = Math.max(1, ...rows.map((row) => Math.max(row.plan || 0, row.spent || 0)));
  const body = rows.map((row) => {
    const planW = Math.max(0, (row.plan / max) * 100);
    const spentW = Math.max(0, (row.spent / max) * 100);
    const tone = neutral ? "mark" : (row.spent > row.plan + 0.004 ? "over" : "ok");
    return `<div class="bar-row">
      <span class="bar-name">${esc(row.label)}</span>
      <span class="bar-track" title="Plan ${esc(row.planLabel)}">
        <i class="spent ${tone}" style="width:${spentW}%"></i>
        <i class="tick" style="left:${planW}%"></i>
      </span>
      <span class="bar-fig ${tone}">${esc(row.spentLabel)}</span>
    </div>`;
  }).join("");
  return `<div class="bars" role="img" aria-label="Plan versus actual">${body}</div>`;
}
