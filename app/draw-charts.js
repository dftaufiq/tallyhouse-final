// draw-charts.js — small inline-SVG charts, drawn from the same computed numbers.
import { fmt0 } from './money-math.js';

// Horizontal envelope bars: one row per envelope, fill = share of budget used.
export function envelopeBars(rows) {
  const max = Math.max(...rows.map((r) => r.budget));
  return rows.map((r) => {
    const w = Math.max(2, (r.spent / max) * 100);
    const over = r.spent > r.budget;
    return `<div class="bar-row"><span class="bar-name">${r.name}</span>` +
      `<span class="bar-track"><span class="bar-fill${over ? ' over' : ''}" style="width:${w.toFixed(1)}%"></span></span>` +
      `<span class="bar-num">${fmt0(r.spent)} <em>/ ${fmt0(r.budget)}</em></span></div>`;
  }).join('');
}

// Income vs spending columns for the eleven-month year view.
export function yearColumns(rows) {
  const max = Math.max(...rows.map((h) => h[1]));
  const cols = rows.map((h) => {
    const ih = (h[1] / max) * 110, sh = (h[2] / max) * 110;
    return `<g><rect x="0" y="${118 - ih}" width="13" height="${ih}" class="col-in" transform="translate(0,0)"/>` +
      `<rect x="15" y="${118 - sh}" width="13" height="${sh}" class="col-out"/>` +
      `<text x="14" y="134" class="col-lab" text-anchor="middle">${h[0].slice(0, 3)}</text></g>`;
  });
  const parts = cols.map((c, i) => c.replace('<g>', `<g transform="translate(${8 + i * 35},0)">`)).join('');
  return `<svg viewBox="0 0 400 142" class="chart" role="img" aria-label="Income and spending by month">${parts}</svg>` +
    `<p class="legend"><span class="dot in"></span> income <span class="dot out"></span> spent</p>`;
}

// Donut of where November's money went, by envelope share of spending.
export function spendDonut(rows, totalSpent) {
  const colours = ['#123524', '#c6f135', '#e4572e', '#2e86ab', '#f2a007', '#7d5ba6', '#0e9594', '#d90368', '#588157', '#bc4749', '#4361ee', '#999999'];
  let acc = 0;
  const R = 52, C = 2 * Math.PI * R;
  const segs = rows.filter((r) => r.spent > 0).map((r, i) => {
    const frac = r.spent / totalSpent;
    const seg = `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${colours[i % colours.length]}" stroke-width="17" stroke-dasharray="${(frac * C).toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-acc * C).toFixed(1)}" transform="rotate(-90 70 70)"/>`;
    acc += frac;
    return seg;
  }).join('');
  return `<svg viewBox="0 0 140 140" class="donut" role="img" aria-label="Spending share by envelope">${segs}` +
    `<text x="70" y="66" class="donut-big" text-anchor="middle">${fmt0(totalSpent)}</text>` +
    `<text x="70" y="84" class="donut-small" text-anchor="middle">spent in Nov</text></svg>`;
}
