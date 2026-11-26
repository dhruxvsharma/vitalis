import { state } from '../state.js';

/**
 * Metadata for every clickable stat. Used by the pointer tooltips and the
 * detail modal. `viz` must match a key in visualizers/index.js.
 */
export const STATS = {
  spo2: { title: 'Blood oxygen', viz: 'spo2', system: 'lungs', tag: 'Stable',
    value: () => `${Math.round(state.spo2)}%`,
    note: 'Each red cell below carries oxygen. Healthy range is 95–100%.',
    facts: [['Min', '95%'], ['Average', '97%'], ['Max', '99%']] },
  hr: { title: 'Heart rate', viz: 'hr', system: 'heart', tag: 'Stable',
    value: () => `${Math.round(state.hr)} bpm`,
    note: 'Live ECG trace, synced to your current pulse.',
    facts: [['Resting', '58'], ['Average', '72'], ['Peak', '112']] },
  bp: { title: 'Blood pressure', viz: 'bp', system: 'heart', tag: 'Optimal',
    value: () => `${state.systolic}/${state.diastolic}`,
    note: 'Arterial pressure wave in mmHg. Systolic peaks, diastolic troughs.',
    facts: [['Systolic', '120'], ['Diastolic', '80'], ['Pulse pressure', '40']] },
  sleep: { title: 'Sleep', viz: 'sleep', system: 'brain', tag: '89% quality',
    value: () => '7h 24m',
    note: 'Hypnogram of last night: awake, REM, light and deep stages.',
    facts: [['Deep', '1h 48m'], ['REM', '1h 55m'], ['Light', '3h 41m']] },
  temp: { title: 'Body temperature', viz: 'temp', system: 'brain', tag: 'Watch',
    value: () => '36.8°C',
    note: '24-hour curve. The shaded band marks elevated readings above 37.0°C.',
    facts: [['Low', '36.2°C'], ['Average', '36.7°C'], ['High', '37.2°C']] },
  body: { title: 'Lean mass', viz: 'body', system: 'gut', tag: 'Improving',
    value: () => '48.2 kg',
    note: 'Body composition by tissue share.',
    facts: [['Lean', '62%'], ['Fat', '22%'], ['Bone & other', '16%']] },
  steps: { title: 'Steps', viz: 'steps', system: 'legs', tag: 'On track',
    value: () => state.steps.toLocaleString(),
    note: 'Progress to your 10,000 step goal, with hourly activity.',
    facts: [['Goal', '10,000'], ['Distance', '4.6 km'], ['Active', '52 min']] },
};
