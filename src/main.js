import './style.css'
import { initGlyphTalk } from './components/GlyphComposer.js'
import { initColorConnection } from './components/ColorConnection.js'

import { initPatternSecrets } from './components/PatternSecrets.js'
import { initVisualEchoes } from './components/VisualEchoes.js'

// --- Routing & State ---
const state = {
  currentTheme: 'glyph' // Start with theme 2
};

const sections = {
  glyph: document.getElementById('glyph-section'),
  color: document.getElementById('color-section'),
  pattern: document.getElementById('pattern-section'),
  visual: document.getElementById('visual-section')
};

const navButtons = document.querySelectorAll('.nav-btn');

function switchTheme(theme) {
  // Update UI
  Object.entries(sections).forEach(([key, section]) => {
    if (key === theme) {
      section.classList.remove('hidden');
      section.classList.add('flex', 'animate-in', 'fade-in', 'duration-500');
    } else {
      section.classList.add('hidden');
      section.classList.remove('flex');
    }
  });

  // Update Buttons
  navButtons.forEach(btn => {
    if (btn.dataset.theme === theme) {
      btn.classList.add('text-cyan-400', 'bg-white/10', 'shadow-[0_0_15px_rgba(34,211,238,0.2)]');
      btn.classList.remove('text-white/50');
    } else {
      btn.classList.remove('text-cyan-400', 'bg-white/10', 'shadow-[0_0_15px_rgba(34,211,238,0.2)]');
      btn.classList.add('text-white/50');
    }
  });

  state.currentTheme = theme;
}

// --- Initialization ---

// Initialize Component Logic
initGlyphTalk(sections.glyph);
initColorConnection(sections.color);
initPatternSecrets(sections.pattern);
initVisualEchoes(sections.visual);

// Setup Navigation
navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    switchTheme(btn.dataset.theme);
  });
});

// Start
switchTheme('glyph');
