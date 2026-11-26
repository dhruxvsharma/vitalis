import './styles/index.css';
import { initHeader } from './components/header.js';
import { initAnatomy, refreshPointerValues } from './components/anatomy.js';
import { initCards } from './components/cards.js';
import { initModal } from './components/modal.js';
import { drawBpDial } from './components/bp-dial.js';
import { startLiveFeed } from './components/live.js';
import { initPages } from './pages.js';
import './styles/pages.css';

// order matters: anatomy builds the pointers that the modal binds click handlers to
initHeader();
initAnatomy();
initCards();
initModal();
drawBpDial();
refreshPointerValues();
startLiveFeed();
initPages();
