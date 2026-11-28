// Two-series balance line. Long schedules are sampled so the SVG stays small.

function sample(points, max) {
  if (points.length <= max) return points.map((value, index) => ({ index, value }));
  const step = (points.length - 1) / (max - 1);
  const out = [];
  for (let i = 0; i < max; i += 1) {
    const index = Math.round(i * step);
    out.push({ index, value: points[index] });
  }
  return out;
}

export function lineChart(series) {
  const width = 640;
  const height = 220;
  const pad = { l: 52, r: 12, t: 16, b: 28 };
  const longest = Math.max(1, ...series.map((item) => item.points.length));
  const sampled = series.map((item) => ({ ...item, pts: sample(item.points, 80) }));
  const peak = Math.max(1, ...sampled.flatMap((item) => item.pts.map((pt) => pt.value)));
  const x = (index) => pad.l + (index / (longest - 1 || 1)) * (width - pad.l - pad.r);
  const y = (value) => pad.t + (1 - value / peak) * (height - pad.t - pad.b);
  const grid = [0, 0.5, 1].map((part) => {
    const yy = y(peak * part);
    const label = Math.round(peak * part).toLocaleString("en-US");
    return `<line x1="${pad.l}" y1="${yy}" x2="${width - pad.r}" y2="${yy}" class="grid"></line><text x="${pad.l - 6}" y="${yy + 4}" text-anchor="end" class="axis">${label}</text>`;
  }).join("");
  const paths = sampled.map((item) => {
    const d = item.pts.map((pt, i) => `${i ? "L" : "M"}${x(pt.index).toFixed(1)},${y(pt.value).toFixed(1)}`).join(" ");
    return `<path d="${d}" fill="none" stroke="${item.color}" stroke-width="2.5"></path>`;
  }).join("");
  const end = `<text x="${width - pad.r}" y="${height - 8}" text-anchor="end" class="axis">month ${longest - 1}</text>`;
  return `<svg class="line" viewBox="0 0 ${width} ${height}" role="img" aria-label="Balance over time">${grid}${paths}${end}</svg>`;
}
