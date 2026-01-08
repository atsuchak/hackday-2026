
const ICONS = [
  // Heart
  { id: 'heart', path: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
  // Star
  { id: 'star', path: 'M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' },
  // Lightning
  { id: 'spark', path: 'M13 10V3L4 14h7v7l9-11h-7z' },
  // Moon
  { id: 'moon', path: 'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z' },
  // Eye
  { id: 'eye', path: 'M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z M12 15a3 3 0 100-6 3 3 0 000 6z' },
  // Sun
  { id: 'sun', path: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z' },
  // Cloud
  { id: 'cloud', path: 'M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z' },
  // Hand/Stop
  { id: 'hand', path: 'M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636' }
];

export function initGlyphTalk(container) {
  let message = [];

  container.innerHTML = `
    <div class="max-w-4xl w-full p-12 text-center space-y-16 animate-in zoom-in duration-700">
      <div class="space-y-4">
        <h2 class="text-5xl font-light tracking-[0.3em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-cyan-200 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Speak Without Words</h2>
        <p class="text-white/40 font-light tracking-wide">Compose a symphony of silence.</p>
      </div>

      <!-- Display Area -->
      <div id="glyph-display" class="glass-panel min-h-[160px] rounded-3xl p-8 flex items-center justify-center gap-6 flex-wrap transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]">
        <span class="text-white/20 italic font-light tracking-widest text-lg">Select symbols to speak...</span>
      </div>

      <!-- Keypad -->
      <div id="glyph-grid" class="grid grid-cols-4 gap-8 max-w-2xl mx-auto">
        ${ICONS.map(icon => `
          <button data-id="${icon.id}" class="group relative aspect-square glass rounded-2xl hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center p-6 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:-translate-y-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor" class="w-10 h-10 text-white/70 group-hover:text-cyan-300 transition-colors duration-300">
              <path stroke-linecap="round" stroke-linejoin="round" d="${icon.path}" />
            </svg>
            <div class="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/5 rounded-2xl transition-all duration-500"></div>
          </button>
        `).join('')}
      </div>

      <!-- Controls -->
      <div class="flex justify-center gap-8">
        <button id="glyph-clear" class="px-8 py-3 rounded-xl border border-white/10 text-white/40 hover:text-red-300 hover:bg-red-500/10 hover:border-red-500/30 transition-all uppercase tracking-widest text-sm">Clear</button>
        <button id="glyph-send" class="px-10 py-3 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all uppercase tracking-widest text-sm font-bold">Broadcast</button>
      </div>
    </div>
  `;

  const display = container.querySelector('#glyph-display');
  const buttons = container.querySelectorAll('#glyph-grid button');
  const clearBtn = container.querySelector('#glyph-clear');
  const sendBtn = container.querySelector('#glyph-send');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (message.length === 0) display.innerHTML = '';
      const id = btn.dataset.id;
      const icon = ICONS.find(i => i.id === id);

      const el = document.createElement('div');
      el.className = 'w-10 h-10 text-cyan-300 animate-in zoom-in spin-in-6 duration-300';
      el.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="${icon.path}" />
        </svg>
      `;
      display.appendChild(el);
      message.push(id);
    });
  });

  clearBtn.addEventListener('click', () => {
    message = [];
    display.innerHTML = '<span class="text-white/20 italic">Select symbols to speak...</span>';
  });

  sendBtn.addEventListener('click', () => {
    if (message.length === 0) return;

    // Animation effect for "sending"
    display.classList.add('scale-110', 'opacity-0', 'blur-sm', 'transition-all', 'duration-500');
    setTimeout(() => {
      message = [];
      display.innerHTML = '<div class="text-cyan-300 font-light tracking-widest uppercase animate-pulse">Message Felt</div>';
      display.classList.remove('scale-110', 'opacity-0', 'blur-sm');

      setTimeout(() => {
        display.innerHTML = '<span class="text-white/20 italic">Select symbols to speak...</span>';
      }, 2000);
    }, 500);
  });
}
