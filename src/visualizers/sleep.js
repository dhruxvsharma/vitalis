import { C } from '../config/theme.js';

// 0 awake, 1 REM, 2 light, 3 deep
const HYPNOGRAM = [0, 1, 2, 3, 3, 2, 3, 3, 2, 1, 2, 2, 3, 2, 1, 2, 2, 1, 2, 1, 2, 2, 1, 0];

/** Step chart of sleep stages that draws itself in. */
export function drawSleep(ctx, w, h, t) {
  const progress = Math.min(1, t / 1.6);
  const n = HYPNOGRAM.length;
  const Y = (stage) => h * .15 + stage * h * .22;
  const X = (i) => 52 + (i * (w - 60)) / (n - 1);

  ['Awake', 'REM', 'Light', 'Deep'].forEach((label, i) => {
    ctx.fillStyle = C.mute;
    ctx.font = `11px ${C.font}`;
    ctx.fillText(label, 8, Y(i) + 4);
    ctx.strokeStyle = 'rgba(224,72,72,.1)';
    ctx.beginPath(); ctx.moveTo(52, Y(i)); ctx.lineTo(w, Y(i)); ctx.stroke();
  });

  ctx.beginPath();
  HYPNOGRAM.forEach((stage, i) => {
    if (X(i) > 52 + (w - 60) * progress) return;
    if (i) { ctx.lineTo(X(i), Y(HYPNOGRAM[i - 1])); ctx.lineTo(X(i), Y(stage)); }
    else ctx.moveTo(X(i), Y(stage));
  });
  ctx.strokeStyle = C.accent;
  ctx.lineWidth = 2.5;
  ctx.stroke();
}
