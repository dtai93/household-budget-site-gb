export function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

export function stat(label, value, sub, tone) {
  return `<article class="stat ${tone || ""}">
    <p class="k">${esc(label)}</p>
    <p class="v">${esc(value)}</p>
    <p class="s">${esc(sub)}</p>
  </article>`;
}

export function sourceLine(text) {
  return `<p class="source">${esc(text)}</p>`;
}
