import { state } from '../state.js';
import { C } from '../config/theme.js';
import { smooth } from '../utils/math.js';

const HOURLY = [2, 1, 0, 0, 0, 1, 6, 9, 5, 3, 4, 7, 6, 4, 5, 8, 7, 5, 4, 3, 2, 1, 0, 0];

/** Progress ring toward the 10,000 step goal plus hourly activity bars. */
export function drawSteps(ctx, w, h, t) {
  const k = smooth(Math.min(1, t / 1.4));
  const cx = h / 2 + 10, r = h * .36;

  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(224,72,72,.12)';
  ctx.beginPath(); ctx.arc(cx, h / 2, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = C.accent;
  ctx.beginPath();
  ctx.arc(cx, h / 2, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, state.steps / 10000) * k);
  ctx.stroke();

  ctx.fillStyle = C.ink;
  ctx.font = `200 30px ${C.font}`;
  ctx.textAlign = 'center';
  ctx.fillText(`${Math.round((state.steps / 100) * k)}%`, cx, h / 2 + 10);
  ctx.textAlign = 'left';

  const barW = (w - cx - r - 60) / 24;
  HOURLY.forEach((v, i) => {
    const bh = v * h * .07 * k;
    ctx.fillStyle = i < 16 ? C.accent : 'rgba(224,72,72,.2)';
    ctx.beginPath();
    ctx.roundRect(cx + r + 40 + i * barW, h - 24 - bh, barW - 3, Math.max(3, bh), 3);
    ctx.fill();
  });
}
