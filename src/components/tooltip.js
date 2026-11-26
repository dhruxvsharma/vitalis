import { $ } from '../utils/dom.js';

const tip = () => $('#tip');

export function showTip(event, text) {
  const el = tip();
  el.textContent = text;
  el.style.opacity = 1;
  el.style.left = `${event.clientX + 12}px`;
  el.style.top = `${event.clientY - 30}px`;
}

export const hideTip = () => { tip().style.opacity = 0; };
