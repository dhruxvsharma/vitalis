import { $ } from '../utils/dom.js';
import { rand } from '../utils/math.js';
import { state } from '../state.js';
import { showTip, hideTip } from './tooltip.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const waveform = Array.from({ length: 40 }, () => 8 + Math.random() * 24);

export function initCards() {
  initSleepChart();
  initHeatmap();
  initHeartBars();
  initCompositionDots();
  drawWave();
}

/* ---- sleep line chart with hover scrubber ---- */
function initSleepChart() {
  const pts = [8, 30, 45, 42, 55, 40, 40, 60, 70, 66, 90, 95];
  const W = 300, H = 100;
  const X = (i) => (i * W) / (pts.length - 1);
  const Y = (v) => H - v;
  const d = 'M' + pts.map((v, i) => `${X(i)} ${Y(v)}`).join(' L');
  $('#sleep-line').setAttribute('d', d);
  $('#sleep-area').setAttribute('d', `${d} L${W} ${H} L0 ${H}Z`);

  const chart = $('#sleep-chart');
  chart.onmousemove = (e) => {
    const rect = chart.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.max(0, Math.min(pts.length - 1, Math.round((x / W) * (pts.length - 1))));
    $('#sleep-cursor').setAttribute('x1', X(i));
    $('#sleep-cursor').setAttribute('x2', X(i));
    $('#sleep-dot').setAttribute('cx', X(i));
    $('#sleep-dot').setAttribute('cy', Y(pts[i]));
    $('#sleep-cursor').style.opacity = $('#sleep-dot').style.opacity = 1;
    $('#sleep-caption').textContent = `${String(11 + (Math.floor(i * .9) % 12)).padStart(2, '0')}:00 · depth ${pts[i]}%`;
  };
  chart.onmouseleave = () => {
    $('#sleep-cursor').style.opacity = $('#sleep-dot').style.opacity = 0;
    $('#sleep-caption').textContent = 'Last night · 89% quality';
  };
}

/* ---- body temperature heatmap ---- */
function initHeatmap() {
  const host = $('#heat');
  for (let i = 0; i < 60; i++) {
    const v = Math.random();
    const label = v > .82 ? 'elevated' : v > .45 ? 'stable' : 'cool';
    const cell = document.createElement('i');
    cell.style.background = v > .82 ? '#ff5a55' : v > .45 ? '#a52a30' : '#5a1a1d';
    cell.style.opacity = .55 + v * .45;
    cell.onmousemove = (e) => showTip(e, `${(35.8 + v * 1.6).toFixed(1)}°C · ${label}`);
    cell.onmouseleave = hideTip;
    host.appendChild(cell);
  }
}

/* ---- 24 hourly heart-rate range bars ---- */
function initHeartBars() {
  const host = $('#hr-bars');
  for (let i = 0; i < 24; i++) {
    const lo = rand(10, 50), hi = lo + rand(15, 45);
    const col = document.createElement('div');
    const range = document.createElement('span');
    range.style.bottom = `${lo}%`;
    range.style.height = `${hi - lo}%`;
    col.appendChild(range);
    col.onmousemove = (e) => showTip(e, `${String(i).padStart(2, '0')}:00 · ${Math.round(48 + lo * .5)}–${Math.round(48 + hi * .7)} bpm`);
    col.onmouseleave = hideTip;
    host.appendChild(col);
  }
}

/* ---- dotted arc for body composition ---- */
function initCompositionDots() {
  const host = $('#comp-dots');
  for (let ring = 0; ring < 4; ring++) {
    const n = 12 + ring * 2, r = 22 + ring * 10;
    for (let i = 0; i <= n; i++) {
      const a = Math.PI * (i / n);
      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('cx', 60 - Math.cos(a) * r);
      dot.setAttribute('cy', 56 - Math.sin(a) * r * .85);
      dot.setAttribute('r', 1.6 + Math.random() * 1.8);
      dot.setAttribute('fill', 'var(--acc)');
      dot.setAttribute('opacity', .25 + Math.random() * .6);
      host.appendChild(dot);
    }
  }
}

/* ---- SpO2 bar waveform ---- */
function drawWave() {
  $('#spo2-wave').innerHTML = waveform.map((h, i) =>
    `<rect x="${i * 3}" y="${20 - h / 2}" width="1.4" height="${h}" rx=".7" fill="${i === waveform.length - 8 ? '#ff5a55' : '#7a2a2d'}"/>`).join('');
}

/** Called every tick by live.js to push fresh values into the cards. */
export function updateLiveCards() {
  $('#hr-now').textContent = Math.round(state.hr);
  $('#spo2-now').textContent = `${Math.round(state.spo2)}%`;
  $('#steps-now').textContent = state.steps.toLocaleString();
  $('#hr-bars').lastElementChild.firstChild.style.height = `${rand(20, 45)}%`;
  waveform.shift();
  waveform.push(8 + Math.random() * 24);
  drawWave();
}
