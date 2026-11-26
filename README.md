# Vitalis

An interactive, anatomy-driven health dashboard. A body model sits at the centre; hover the pointers around it for live vitals, switch body systems from the rail, and click any stat for a live visualizer.

Vanilla JavaScript + CSS, bundled with [Vite](https://vitejs.dev). No framework, no runtime dependencies.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs ./dist (static, works from any sub-path)
npm run preview   # serve the production build locally
```

Requires Node 18+.

## Features

- Anatomy image with glowing organ highlights and faint dotted key zones
- Pointers outside the body, filtered by the selected system (Heart, Lungs, Brain, Core, Legs)
- Live vitals feed (simulated) updating cards, pointers and the blood pressure dial
- Click-to-open detail modal with a dedicated canvas visualizer per stat
- ⌘K / Ctrl+K search that dims non-matching cards
- Hover scrubbing on the sleep chart, heatmap and heart-rate bars
- Responsive down to phone widths

## Project structure

```
index.html                  page skeleton (cards, header, dial container)
src/
  main.js                   entry point, wires everything together
  state.js                  live vitals + UI state
  config/
    systems.js              body systems, organ glows, pointers, zone outlines
    stats.js                titles, notes, facts and visualizer key for each stat
    theme.js                colours for canvas drawing
  components/
    header.js               nav tabs, search, keyboard shortcuts
    anatomy.js              rail, organs, pointers, zones, zoom
    bp-dial.js              the SVG blood pressure dial
    cards.js                sleep chart, heatmap, heart bars, composition dots, SpO2 wave
    modal.js                detail modal and canvas animation loop
    live.js                 simulated sensor feed
    tooltip.js              shared cursor tooltip
  visualizers/              one canvas drawing module per stat + index.js registry
  styles/                   tokens, base, layout, cards, anatomy, modal, responsive
  assets/body.webp          anatomy image
```

## Customising

- **Colours / fonts:** `src/styles/tokens.css` (UI) and `src/config/theme.js` (canvas).
- **Move a pointer or zone:** edit its `x`, `y` and `zone` in `src/config/systems.js`. Values are % of the figure box.
- **Add a body system:** add an entry to `SYSTEMS` and list the pointer ids it should show.
- **Add a stat:** add it to `STATS`, add a pointer in `POINTERS` (optional), write a drawer in `src/visualizers/`, and register it in `visualizers/index.js`.
- **Use real data:** replace `startLiveFeed()` in `src/components/live.js` with your API or WebSocket and update the `state` object.

## Notes

- The anatomy image is a user-supplied asset; replace `src/assets/body.webp` with any 2:3 transparent PNG/WebP and adjust organ and zone coordinates.
- Inter Tight loads from Google Fonts; swap the `<link>` in `index.html` to self-host.
