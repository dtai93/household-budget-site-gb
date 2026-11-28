// SVG donut. Values are dollars already summed by the caller.

function num(n) {
  return Math.round(n * 100) / 100;
}

export function donutChart(slices, center) {
  const total = slices.reduce((sum, slice) => sum + (Number(slice.value) || 0), 0) || 1;
  const size = 168;
  const radius = 58;
  const circ = 2 * Math.PI * radius;
  let offset = 0;
  const rings = slices.map((slice) => {
    const value = Math.max(0, Number(slice.value) || 0);
    const dash = (value / total) * circ;
    const gap = circ - dash;
    const circle = `<circle cx="84" cy="84" r="${radius}" fill="none" stroke="${slice.color}" stroke-width="22" stroke-dasharray="${num(dash)} ${num(gap)}" stroke-dashoffset="${num(-offset)}" transform="rotate(-90 84 84)"></circle>`;
    offset += dash;
    return circle;
  }).join("");
  const label = center == null ? "" : `<text x="84" y="80" text-anchor="middle" class="donut-k">${center[0]}</text><text x="84" y="100" text-anchor="middle" class="donut-v">${center[1]}</text>`;
  return `<svg class="donut" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by group">${rings}${label}</svg>`;
}
