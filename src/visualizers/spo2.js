import { state } from '../state.js';
import { C } from '../config/theme.js';

/** Red cells flowing through a vessel; the share that is bright follows live SpO2. */
export function drawSpo2(ctx, w, h, t) {
  const n = 70;
  ctx.fillStyle = 'rgba(224,72,72,.08)';
  ctx.fillRect(0, h * .2, w, h * .6);
  for (let i = 0; i < n; i++) {
    const x = (i * w / n + t * 70) % w;
    const y = h / 2 + Math.sin(x / 45 + i * .7) * h * .25;
    const oxygenated = ((i * 37) % 100) < state.spo2;
    ctx.beginPath();
    ctx.ellipse(x, y, 10, 6.5, Math.sin(x / 45) * .5, 0, 7);
    ctx.fillStyle = oxygenated ? C.accent : C.deep;
    ctx.shadowColor = oxygenated ? C.hot : 'transparent';
    ctx.shadowBlur = oxygenated ? 8 : 0;
    ctx.fill();
  }
  ctx.shadowBlur = 0;
}
