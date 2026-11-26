import { state } from '../state.js';
import { C } from '../config/theme.js';
import { gauss, smooth } from '../utils/math.js';

const angle = (v) => Math.PI * (1 - (v - 40) / 140);
const pulse = (p) => (p < .18 ? smooth(p / .18) : Math.exp(-(p - .18) * 3.2) * .85 + .06 * gauss(p, .38, .03));

/** Large dial (left) plus live arterial pressure wave (right, wide screens only). */
export function drawBloodPressure(ctx, w, h, t) {
  const { systolic: sys, diastolic: dia, hr } = state;
  const wide = w >= 540;
  const cx = wide ? 175 : w / 2, cy = h - 20, r = 100;
  const at = (v, R) => [cx + R * Math.cos(angle(v)), cy - R * Math.sin(angle(v))];

  // track + range arc
  ctx.lineCap = 'round';
  ctx.lineWidth = 12;
  ctx.strokeStyle = 'rgba(224,72,72,.15)';
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.stroke();
  ctx.strokeStyle = C.accent;
  ctx.beginPath(); ctx.arc(cx, cy, r, -angle(dia), -angle(sys)); ctx.stroke();

  // ticks and labels
  ctx.lineCap = 'butt';
  ctx.lineWidth = 1.5;
  ctx.font = `10px ${C.font}`;
  ctx.textAlign = 'center';
  for (let v = 40; v <= 180; v += 10) {
    const major = v % 20 === 0;
    const [x1, y1] = at(v, r + 12), [x2, y2] = at(v, r + (major ? 22 : 18));
    ctx.strokeStyle = C.grid;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    if (major) { const [lx, ly] = at(v, r + 34); ctx.fillStyle = C.mute; ctx.fillText(v, lx, ly + 3); }
  }

  // dome, needles, readout
  ctx.fillStyle = C.dome;
  ctx.beginPath(); ctx.arc(cx, cy, r - 18, Math.PI, 0); ctx.fill();
  ctx.lineCap = 'round';
  ctx.lineWidth = 3;
  [[dia, C.soft], [sys, '#fff']].forEach(([v, color]) => {
    const [ax, ay] = at(v, r - 24), [bx, by] = at(v, r - 44), [qx, qy] = at(v, r);
    ctx.strokeStyle = color;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    ctx.beginPath(); ctx.arc(qx, qy, 7, 0, 7); ctx.fillStyle = color; ctx.fill();
    ctx.strokeStyle = C.accent; ctx.stroke();
  });
  ctx.fillStyle = '#fff';
  ctx.font = `300 24px ${C.font}`;
  ctx.fillText(`${sys}/${dia}`, cx, cy - 8);
  ctx.textAlign = 'left';

  if (!wide) return;

  // pressure wave
  const x0 = 370;
  const Y = (v) => h - ((v - 60) / 90) * h * .8 - h * .1;
  [[sys, 'SYS'], [dia, 'DIA']].forEach(([v, label]) => {
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = C.grid;
    ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(w - 12, Y(v)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = C.mute;
    ctx.font = `11px ${C.font}`;
    ctx.fillText(`${label} ${v}`, x0, Y(v) - 5);
  });
  ctx.beginPath();
  for (let x = x0 + 56; x <= w - 12; x += 2) {
    const phase = ((((t - (w - x) / 130) * hr) / 60) % 1 + 1) % 1;
    const v = dia + (sys - dia) * pulse(phase);
    x > x0 + 56 ? ctx.lineTo(x, Y(v)) : ctx.moveTo(x, Y(v));
  }
  ctx.strokeStyle = C.accent;
  ctx.lineWidth = 2.5;
  ctx.stroke();
}
