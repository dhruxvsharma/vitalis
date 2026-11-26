import { C } from '../config/theme.js';

/** 24-hour body temperature curve with an "elevated" band and a pulsing now-marker. */
export function drawTemperature(ctx, w, h, t) {
  const temp = (hour) => 36.7 + .5 * Math.sin((hour / 24 - .62) * 6.283);
  const Y = (v) => h - ((v - 36) / 1.6) * h;
  const at = (hour) => [(hour / 24) * w, Y(temp(hour))];

  ctx.fillStyle = 'rgba(255,90,85,.14)';
  ctx.fillRect(0, 0, w, Y(37));
  ctx.fillStyle = C.hot;
  ctx.font = `11px ${C.font}`;
  ctx.fillText('Elevated >37.0°C', 8, 14);

  ctx.beginPath();
  for (let hour = 0; hour <= 24; hour += .25) {
    const [x, y] = at(hour);
    hour ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.strokeStyle = C.accent;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const [nx, ny] = at(15);
  ctx.beginPath(); ctx.arc(nx, ny, 6 + Math.sin(t * 4) * 2, 0, 7); ctx.fillStyle = 'rgba(224,72,72,.35)'; ctx.fill();
  ctx.beginPath(); ctx.arc(nx, ny, 4, 0, 7); ctx.fillStyle = C.accent; ctx.fill();

  ctx.fillStyle = C.mute;
  [0, 6, 12, 18, 24].forEach((hour) => ctx.fillText(`${hour}h`, (hour / 24) * w + (hour ? -14 : 4), h - 6));
}
