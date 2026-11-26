import { $, $$ } from '../utils/dom.js';
import { state } from '../state.js';
import { SYSTEMS, POINTERS } from '../config/systems.js';
import { STATS } from '../config/stats.js';

const figure = () => $('#figure');

/** Builds rail buttons, organ glows, pointers and zone outlines from config. */
export function initAnatomy() {
  buildRail();
  buildOrgans();
  buildPointers();
  buildZones();
  bindZoom();
  selectSystem(state.system);
}

function buildRail() {
  $('#rail').innerHTML = SYSTEMS.map((s) =>
    `<button role="tab" data-system="${s.id}" title="${s.label}">${s.icon}<span>${s.label}</span></button>`).join('');
  $$('#rail button').forEach((btn) => { btn.onclick = () => selectSystem(btn.dataset.system); });
}

function buildOrgans() {
  figure().insertAdjacentHTML('beforeend', SYSTEMS.map(({ id, organ: o }) =>
    `<div class="organ" id="organ-${id}" style="left:${o.left}%;top:${o.top}%;width:${o.w}%;height:${o.h}%"></div>`).join(''));
}

function buildPointers() {
  figure().insertAdjacentHTML('beforeend', POINTERS.map((p) =>
    `<button class="ptr ${p.side === 'right' ? 'r' : ''}" data-open="${p.id}" aria-label="${p.label}" style="--x:${p.x}%;--y:${p.y}%">
       <span class="pt"><span class="lbl">${p.label}</span><b class="pv" data-stat="${p.id}"></b><em>Click to open</em></span>
     </button>`).join(''));

  // hovering a pointer highlights its zone outline
  $$('.ptr').forEach((btn) => {
    const zone = () => $(`#zone-${btn.dataset.open}`);
    ['mouseenter', 'focus'].forEach((e) => btn.addEventListener(e, () => zone().classList.add('hot')));
    ['mouseleave', 'blur'].forEach((e) => btn.addEventListener(e, () => zone().classList.remove('hot')));
  });
}

function buildZones() {
  $('#zones').innerHTML = POINTERS.map(({ id, x: px, y: py, zone: z }) => {
    const dir = px > z.x ? 1 : -1;
    const cy = z.y * 1.5; // zones viewBox is 100 x 150
    return `<g id="zone-${id}"><ellipse cx="${z.x}" cy="${cy}" rx="${z.rx}" ry="${z.ry}"/>`
         + `<line x1="${z.x + dir * z.rx}" y1="${cy}" x2="${px - dir * 3}" y2="${py * 1.5}"/></g>`;
  }).join('');
}

function bindZoom() {
  const setZoom = (delta) => {
    state.zoom = delta === 0 ? 1 : Math.min(1.8, Math.max(.7, state.zoom + delta));
    $('#stage').style.transform = `scale(${state.zoom})`;
  };
  $('#zoom-in').onclick = () => setZoom(.2);
  $('#zoom-out').onclick = () => setZoom(-.2);
  $('#zoom-reset').onclick = () => setZoom(0);
}

/** Highlights one system and shows only its pointers and zones. */
export function selectSystem(id) {
  state.system = id;
  const system = SYSTEMS.find((s) => s.id === id);
  $$('#rail button').forEach((b) => b.classList.toggle('on', b.dataset.system === id));
  $$('.organ').forEach((o) => o.classList.toggle('on', o.id === `organ-${id}`));
  $$('.ptr').forEach((btn) => {
    const off = !system.pointers.includes(btn.dataset.open);
    btn.classList.toggle('off', off);
    $(`#zone-${btn.dataset.open}`).classList.toggle('off', off);
  });
}

/** Refreshes the live values shown inside pointer tooltips. */
export function refreshPointerValues() {
  $$('.pv').forEach((el) => { el.textContent = STATS[el.dataset.stat].value(); });
}
