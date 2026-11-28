const LINKS = [
  ["", "Dashboard"],
  ["plan", "Plan"],
  ["transactions", "Transactions"],
  ["bills", "Bills"],
  ["goals", "Goals"],
  ["debt", "Debt"],
  ["benchmarks", "Benchmarks"],
  ["guides", "Guides"],
];

const routes = {
  "": () => import("./pages/dashboard.js"),
  "plan": () => import("./pages/plan.js"),
  "transactions": () => import("./pages/transactions.js"),
  "bills": () => import("./pages/bills.js"),
  "goals": () => import("./pages/goals.js"),
  "debt": () => import("./pages/debt.js"),
  "benchmarks": () => import("./pages/benchmarks.js"),
  "guides": () => import("./pages/guides.js"),
};

function parseHash() {
  const raw = (location.hash || "#/").replace(/^#\/?/, "");
  const [path, qs] = raw.split("?");
  return { path: path || "", query: Object.fromEntries(new URLSearchParams(qs || "")) };
}

function paintNav(path) {
  const html = LINKS.map(([id, label]) => {
    const href = id ? `#/${id}` : "#/";
    const on = path === id ? " on" : "";
    return `<a class="${on.trim()}" href="${href}" ${on ? 'aria-current="page"' : ""}>${label}</a>`;
  }).join("");
  document.getElementById("nav").innerHTML = html;
  document.getElementById("tabs").innerHTML = html;
}

let token = 0;

export async function draw() {
  const mine = ++token;
  const { path, query } = parseHash();
  paintNav(routes[path] ? path : "");
  const root = document.getElementById("app");
  const load = routes[path];
  if (!load) {
    root.innerHTML = `<section class="card"><h1>That page is not on the map</h1><p><a href="#/">Back to the dashboard</a></p></section>`;
    return;
  }
  try {
    const mod = await load();
    if (mine !== token) return;
    root.innerHTML = "";
    await mod.render(root, query);
  } catch (err) {
    if (mine !== token) return;
    root.innerHTML = `<section class="card"><h1>This section did not open</h1><p>${String(err && err.message || err)}</p></section>`;
  }
}

export function start() {
  window.addEventListener("hashchange", () => { draw(); });
  const reset = async () => {
    const store = await import("./store.js");
    store.resetExample();
  };
  document.getElementById("reset").addEventListener("click", reset);
  document.getElementById("reset-phone").addEventListener("click", reset);
  import("./store.js").then((store) => store.subscribe(() => { draw(); }));
  if (!location.hash) location.hash = "#/";
  draw();
}
