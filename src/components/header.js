import { $, $$ } from '../utils/dom.js';
import { closeStat } from './modal.js';

export function initHeader() {
  // section tabs
  $$('#nav button').forEach((btn) => {
    btn.onclick = () => {
      $$('#nav button').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
    };
  });

  // keyword search dims cards that do not match
  const search = $('#search');
  search.oninput = () => {
    const q = search.value.toLowerCase().trim();
    $$('.card[data-stat]').forEach((card) =>
      card.classList.toggle('dim', !!q && !card.dataset.tags.includes(q)));
  };

  // ⌘K / Ctrl+K focuses search, Esc closes the modal
  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.focus(); }
    if (e.key === 'Escape') closeStat();
  });
}
