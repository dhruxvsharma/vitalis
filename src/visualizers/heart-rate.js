import { state } from '../state.js';
import { C } from '../config/theme.js';
import { gauss } from '../utils/math.js';

/** One synthetic ECG beat (P wave, QRS complex, T wave) over phase 0..1. */
const ecg = (p) =>
  .1 * gauss(p, .12, .03) - .15 * gauss(p, .27, .008) + gauss(p, .3, .01) - .28 * gauss(p, .33, .012) + .22 * gauss(p, .55, .05);

/** Scrolling ECG trace synced to the live heart rate. */
export function drawHeartRate(ctx, w, h, t) {
  ctx.strokeStyle = 'rgba(224,72,72,.12)';
  for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(i * w / 8, 0); ctx.lineTo(i * w / 8, h); ctx.stroke(); }

  ctx.beginPath();
  let lastY = 0;
  for (let x = 0; x <= w; x += 2) {
    const phase = ((((t - (w - x) / 130) * state.hr) / 60) % 1 + 1) % 1;
    lastY = h * .68 - ecg(phase) * h * .5;
    x ? ctx.lineTo(x, lastY) : ctx.moveTo(x, lastY);
  }
  ctx.strokeStyle = C.accent;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w - 4, lastY, 5, 0, 7);
  ctx.fillStyle = C.hot;
  ctx.fill();
}
