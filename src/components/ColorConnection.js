
export function initColorConnection(container) {
  // State
  let correctColor = null;

  async function fetchColorChallenge() {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center space-y-8 animate-pulse">
        <div class="text-2xl text-white/50 tracking-widest uppercase">Syncing Minds...</div>
        <div class="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin"></div>
      </div>
    `;

    try {
      // 1. Generate random hex
      const randomHex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

      // 2. Fetch scheme from API
      const response = await fetch(`https://www.thecolorapi.com/scheme?hex=${randomHex}&mode=complement&count=1`);
      const data = await response.json();

      const seedColor = data.seed;
      const complementColor = data.colors[0]; // The correct answer

      // 3. Generate distractors
      const distractors = [
        generateRandomColor(),
        generateRandomColor()
      ];

      // 4. Shuffle options
      const options = [
        { hex: complementColor.hex.value, isCorrect: true },
        { hex: distractors[0], isCorrect: false },
        { hex: distractors[1], isCorrect: false }
      ].sort(() => Math.random() - 0.5);

      correctColor = complementColor.hex.value;

      renderChallenge(seedColor, options);

    } catch (e) {
      console.error(e);
      // Fallback mode
      const fallbackHex = '#00ffff';
      const fallbackComp = '#ff0000';
      const options = [
        { hex: fallbackComp, isCorrect: true },
        { hex: '#00ff00', isCorrect: false },
        { hex: '#0000ff', isCorrect: false }
      ].sort(() => Math.random() - 0.5);

      correctColor = fallbackComp;
      renderChallenge({ hex: { value: fallbackHex } }, options);
    }
  }

  function generateRandomColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  }

  function renderChallenge(seed, options) {
    container.innerHTML = `
      <div class="max-w-5xl w-full p-12 text-center space-y-16 animate-in fade-in duration-700">
        <div class="space-y-4">
            <h2 class="text-4xl font-light tracking-[0.2em] uppercase text-white/70">Mind Sync</h2>
            <p class="text-xl text-white/50 font-light">If silence had a color, what completes this thought?</p>
        </div>
        
        <div class="flex flex-col md:flex-row items-center justify-center gap-16 mt-12 bg-white/5 p-12 rounded-[3rem] border border-white/5 shadow-2xl backdrop-blur-sm">
          <!-- The Prompt -->
          <div class="space-y-6 flex flex-col items-center group">
            <div class="w-56 h-56 rounded-full shadow-[0_0_60px_rgba(0,0,0,0.6)] transform group-hover:scale-105 transition duration-500 border-4 border-white/5" style="background-color: ${seed.hex.value}"></div>
            <div class="text-sm tracking-[0.3em] uppercase text-white/30">Signal</div>
          </div>

          <div class="text-6xl text-white/10 font-thin animate-pulse">?</div>

          <!-- The Choice -->
          <div class="grid grid-cols-1 gap-6">
             ${options.map(opt => `
               <button data-hex="${opt.hex}" data-correct="${opt.isCorrect}" class="color-opt w-28 h-28 rounded-3xl shadow-lg border-4 border-transparent hover:scale-110 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all duration-300 transform hover:rotate-3 active:scale-95" style="background-color: ${opt.hex}"></button>
             `).join('')}
          </div>
        </div>

        <div id="feedback-area" class="h-16 text-2xl font-light tracking-[0.2em] pt-8 opacity-0 transition-all duration-500"></div>
      </div>
    `;

    const feedback = container.querySelector('#feedback-area');
    container.querySelectorAll('.color-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const isCorrect = btn.dataset.correct === 'true';

        if (isCorrect) {
          feedback.innerHTML = '<span class="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">Minds Connected</span>';
          feedback.style.opacity = '1';
          btn.style.borderColor = '#fff';

          // Next round after delay
          setTimeout(() => {
            fetchColorChallenge();
          }, 2000);
        } else {
          feedback.innerHTML = '<span class="text-red-400">Signal Lost</span>';
          feedback.style.opacity = '1';
          btn.classList.add('opacity-50', 'cursor-not-allowed');
        }
      });
    });
  }

  fetchColorChallenge();
}
