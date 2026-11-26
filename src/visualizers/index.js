import { drawSpo2 } from './spo2.js';
import { drawHeartRate } from './heart-rate.js';
import { drawBloodPressure } from './blood-pressure.js';
import { drawSleep } from './sleep.js';
import { drawTemperature } from './temperature.js';
import { drawComposition } from './composition.js';
import { drawSteps } from './steps.js';

/**
 * Registry of canvas visualizers. Signature: (ctx, width, height, seconds) => void.
 * To add one: create the file, then register it here and reference its key in config/stats.js.
 */
export const VISUALIZERS = {
  spo2: drawSpo2,
  hr: drawHeartRate,
  bp: drawBloodPressure,
  sleep: drawSleep,
  body: drawComposition,
  temp: drawTemperature,
  steps: drawSteps,
};
