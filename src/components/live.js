import { rand, clamp } from '../utils/math.js';
import { state } from '../state.js';
import { updateLiveCards } from './cards.js';
import { drawBpDial } from './bp-dial.js';
import { refreshPointerValues } from './anatomy.js';

/** Simulates a live sensor feed. Replace this with real data (WebSocket, API polling, ...). */
export function startLiveFeed(intervalMs = 1500) {
  setInterval(() => {
    state.hr = clamp(state.hr + rand(-2.5, 2.5), 58, 84);
    state.spo2 = clamp(state.spo2 + rand(-.5, .5), 95, 99);
    state.steps += Math.round(rand(0, 9));
    state.systolic = Math.round(rand(117, 123));
    state.diastolic = Math.round(rand(78, 82));
    updateLiveCards();
    drawBpDial();
    refreshPointerValues();
  }, intervalMs);
}
