const icon = (d) =>
  `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

/**
 * Body systems shown in the rail.
 * `organ`   glow position/size over the anatomy image, in % of the figure box.
 * `pointers` ids of the POINTERS shown while this system is selected.
 */
export const SYSTEMS = [
  { id: 'heart', label: 'Heart', pointers: ['hr'],
    organ: { left: 51, top: 22.5, w: 11, h: 8 },
    icon: icon('M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.4-7 10-7 10zM8 11h2l1.2-2 1.6 4 1.2-2h2') },
  { id: 'lungs', label: 'Lungs', pointers: ['spo2'],
    organ: { left: 50, top: 22, w: 30, h: 14 },
    icon: icon('M9 5v6c0 3-1 6-4.5 7 0-4 .5-8 2-11.5M15 5v6c0 3 1 6 4.5 7 0-4-.5-8-2-11.5M12 3v8M12 8c-1 1-2 1-3 1M12 8c1 1 2 1 3 1') },
  { id: 'brain', label: 'Brain', pointers: ['sleep', 'temp'],
    organ: { left: 50.5, top: 6, w: 14, h: 8 },
    icon: icon('M9.5 4.5A3 3 0 0 0 6.5 8a3 3 0 0 0-1.3 5 3 3 0 0 0 2.8 4 3 3 0 0 0 4 2V6a2 2 0 0 0-2.5-1.5zM14.5 4.5A3 3 0 0 1 17.5 8a3 3 0 0 1 1.3 5 3 3 0 0 1-2.8 4 3 3 0 0 1-4 2') },
  { id: 'gut', label: 'Core', pointers: ['body'],
    organ: { left: 52, top: 37, w: 24, h: 14 },
    icon: icon('M6 6h9a3.2 3.2 0 0 1 0 6.4H9A3.2 3.2 0 0 0 9 18.8h9') },
  { id: 'legs', label: 'Legs', pointers: ['steps'],
    organ: { left: 50, top: 66, w: 44, h: 30 },
    icon: icon('M3.5 10v4M6.5 7v10M17.5 7v10M20.5 10v4M6.5 12h11') },
];

/**
 * Hover pointers placed in the margins around the figure.
 * x/y are % of the figure box; `zone` is the dotted outline on the body
 * (centre x/y in %, radii in SVG units of the 100x150 zones viewBox).
 */
export const POINTERS = [
  { id: 'sleep', label: 'Sleep',       x: 96, y: 5,  side: 'right', zone: { x: 50, y: 6.5, rx: 7,  ry: 6 } },
  { id: 'temp',  label: 'Temperature', x: 96, y: 14, side: 'right', zone: { x: 50, y: 11,  rx: 5,  ry: 3.5 } },
  { id: 'spo2',  label: 'Blood oxygen', x: 96, y: 24, side: 'right', zone: { x: 50, y: 22,  rx: 16, ry: 10 } },
  { id: 'hr',    label: 'Heart rate',  x: 96, y: 33, side: 'right', zone: { x: 51, y: 22.5, rx: 6, ry: 6 } },
  { id: 'body',  label: 'Lean mass',   x: 96, y: 43, side: 'right', zone: { x: 51, y: 38,  rx: 12, ry: 10 } },
  { id: 'steps', label: 'Steps',       x: 4,  y: 62, side: 'left',  zone: { x: 38, y: 62,  rx: 9,  ry: 20 } },
];
