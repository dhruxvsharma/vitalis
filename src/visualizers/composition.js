import { C } from '../config/theme.js';
import { smooth } from '../utils/math.js';

const PARTS = [['Lean', .62, C.accent], ['Fat', .22, '#ff9d96'], ['Bone & other', .16, C.deep]];

/** Animated bars for body composition by tissue share. */
export function drawComposition(ctx, w, h, t) {
  const k = smooth(Math.min(1, t / 1.2));
  PARTS.forEach(([label, share, color], i) => {
    const y = 34 + i * 62;
    ctx.fillStyle = C.mute;
    ctx.font = `12px ${C.font}`;
    ctx.fillText(`${label} ${Math.round(share * 100)}%`, 20, y - 8);
    ctx.fillStyle = 'rgba(224,72,72,.1)';
    ctx.fillRect(20, y, w - 40, 22);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(20, y, Math.max(2, (w - 40) * share * k), 22, 6);
    ctx.fill();
  });
}
