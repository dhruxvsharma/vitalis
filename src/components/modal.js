import { $, $$ } from '../utils/dom.js';
import { STATS } from '../config/stats.js';
import { VISUALIZERS } from '../visualizers/index.js';
import { selectSystem } from './anatomy.js';

let frame = 0;

export function initModal() {
  // anything with data-stat (cards) or data-open (pointers, dial) opens the visualizer
  $$('[data-stat].card').forEach((el) => { el.onclick = () => openStat(el.dataset.stat); });
  $$('[data-open]').forEach((el) => { el.onclick = () => openStat(el.dataset.open); });
  $('#modal').onclick = (e) => { if (e.target.id === 'modal') closeStat(); };
}

export function openStat(key) {
  const stat = STATS[key];
  selectSystem(stat.system); // keep the body view in sync with the stat

  $('#modal-box').innerHTML = `
    <div class="vh">
      <div><div class="lbl">${stat.title}</div><div class="big" id="modal-value">${stat.value()}</div></div>
      <div style="text-align:right"><button class="close" id="modal-close" aria-label="Close">✕</button><br>
        <span class="chip ${stat.tag === 'Watch' ? 'warn' : ''}">${stat.tag}</span></div>
    </div>
    <canvas id="viz"></canvas>
    <p class="lbl" style="margin:0 0 12px">${stat.note}</p>
    <div class="stats">${stat.facts.map(([k, v]) => `<div><span class="lbl">${k}</span><b>${v}</b></div>`).join('')}</div>`;
  $('#modal').classList.add('show');
  $('#modal-close').onclick = closeStat;

  const canvas = $('#viz');
  const dpr = devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  const draw = VISUALIZERS[stat.viz];
  const start = performance.now();
  let lastValueUpdate = 0;

  cancelAnimationFrame(frame);
  const loop = (now) => {
    if (!$('#modal').classList.contains('show')) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 2;
    ctx.lineCap = 'butt';
    draw(ctx, w, h, (now - start) / 1000);
    if (now - lastValueUpdate > 400) { lastValueUpdate = now; $('#modal-value').textContent = stat.value(); }
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);
}

export function closeStat() {
  $('#modal').classList.remove('show');
  cancelAnimationFrame(frame);
}
