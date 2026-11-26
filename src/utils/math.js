export const rand = (a, b) => a + Math.random() * (b - a);
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
/** Gaussian bump centred on `mean`, used to build the ECG and pressure waveforms. */
export const gauss = (p, mean, width) => Math.exp(-((p - mean) ** 2) / (2 * width * width));
export const smooth = (x) => x * x * (3 - 2 * x);
