/* The one progress graphic: the new lamp. Five segments, one per stop, each filling over its 12 stages. */
"use strict";
function arc(a, b, r) { const p = t => [50 + r * Math.sin(t), 50 - r * Math.cos(t)].map(v => v.toFixed(2)); return `M${p(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b)}`; }
function lampRing(parts, middle, cls) { // parts: [{col, k 0-1}]
  const n = parts.length, step = Math.PI * 2 / n, gap = n > 6 ? .075 : .17, all = parts.every(p => p.k >= 1);
  return `<svg viewBox="0 0 100 100" class="${cls || ""}${all ? " full" : ""}" aria-hidden="true"><circle class="glow" cx="50" cy="50" r="34"/>` + parts.map((p, i) => {
    const a = i * step + gap, b = (i + 1) * step - gap;
    return `<path class="track" d="${arc(a, b, 42)}"/>` + (p.k > 0 ? `<path d="${arc(a, a + (b - a) * Math.min(1, p.k), 42)}" stroke="${p.col}"/>` : "");
  }).join("") + middle + "</svg>";
}
const STAR = `<path class="star" d="M50 24l5.2 10.6 11.6 1.7-8.4 8.2 2 11.6L50 50.6l-10.4 5.5 2-11.6-8.4-8.2 11.6-1.7z"/>`;
