import { $ } from '../utils/dom.js';
import { state } from '../state.js';

const CX = 200, CY = 192, R = 150;
const angle = (mmHg) => Math.PI * (1 - (mmHg - 40) / 140); // 40 → left, 180 → right
const point = (mmHg, radius) => [CX + radius * Math.cos(angle(mmHg)), CY - radius * Math.sin(angle(mmHg))];

/** Redraws ticks, the systolic/diastolic range arc, needles and centre readout. */
export function drawBpDial() {
  let svg = '';
  for (let v = 40; v <= 180; v += 5) {
    const major = v % 20 === 0;
    const [x1, y1] = point(v, R - (major ? 12 : 7));
    const [x2, y2] = point(v, R);
    svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${major ? '#b8a09d' : '#dcc9c6'}" stroke-width="${major ? 1.6 : 1}"/>`;
    if (major) {
      const [lx, ly] = point(v, R + 14);
      svg += `<text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="10" fill="#8c7b7a">${v}</text>`;
    }
  }

  const [dx, dy] = point(state.diastolic, R - 4);
  const [sx, sy] = point(state.systolic, R - 4);
  svg += `<path d="M${dx} ${dy}A${R - 4} ${R - 4} 0 0 1 ${sx} ${sy}" fill="none" stroke="#e04848" stroke-width="7" stroke-linecap="round"/>`;

  [[state.diastolic, '#ff8f8a'], [state.systolic, '#fff']].forEach(([v, color]) => {
    const [px, py] = point(v, R - 4);
    const [ax, ay] = point(v, 100);
    const [bx, by] = point(v, 76);
    svg += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>`
         + `<circle cx="${px}" cy="${py}" r="6" fill="${color}" stroke="#e04848" stroke-width="2.5"/>`;
  });

  $('#bp-ticks').innerHTML = svg;
  $('#bp-value').textContent = `${state.systolic}/${state.diastolic}`;
}
