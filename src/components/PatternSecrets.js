export function initPatternSecrets(container) {
  const PRIVATE_QUOTES = [
    { content: "The soul usually knows what to do to heal itself. The challenge is to silence the mind.", author: "Caroline Myss" },
    { content: "Silence is the sleep that nourishes wisdom.", author: "Francis Bacon" },
    { content: "Listen to the silence. It has so much to say.", author: "Rumi" },
    { content: "He who does not understand your silence will probably not understand your words.", author: "Elbert Hubbard" },
    { content: "In the silence behind what can be heard lies the answers we have been searching for.", author: "Unknown" },
    { content: "Silence is a source of great strength.", author: "Lao Tzu" },
    { content: "Words can be twisted into any shape. Promises can be made to lull the heart. But it's in the silence that the truth is heard.", author: "Unknown" }
  ];

  // Helper to ensure container is visible
  if (!container) {
    console.error("PatternSecrets: Container not found");
    return;
  }

  // 1. Initial Render (Synchronous) - Ensures DOM is populated immediately
  // Using explicit min-height to prevent collapse
  container.innerHTML = `
    <div id="pattern-wrapper" class="relative w-full flex-1 min-h-[50vh] flex items-center justify-center overflow-hidden bg-black select-none cursor-none rounded-3xl border border-white/5 shadow-2xl">
      
      <!-- Loading State -->
      <div id="pattern-loader" class="absolute inset-0 flex flex-col items-center justify-center z-50 bg-black transition-opacity duration-500">
         <div class="w-12 h-12 border-4 border-white/20 border-t-cyan-400 rounded-full animate-spin mb-4"></div>
         <div class="text-xs tracking-[0.3em] text-cyan-400/50 uppercase animate-pulse">Initializing Secret...</div>
      </div>

      <!-- Background Layer (The Pattern/Image) -->
      <div id="pattern-bg" class="absolute inset-0 bg-cover bg-center opacity-30 transition-opacity duration-1000 transform scale-105"></div>

      <!-- Hidden Text Layer -->
      <div id="hidden-layer" class="absolute inset-0 flex items-center justify-center p-8 md:p-20 text-center pointer-events-none z-10 transition-opacity duration-500 opacity-0">
         <h1 id="secret-text" class="text-3xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]" 
             style="-webkit-text-stroke: 1px rgba(255,255,255,0.1);">
            "Silence is the sleep that nourishes wisdom."
         </h1>
      </div>

      <!-- Flashlight Overlay (Mask) -->
      <div id="flashlight" class="absolute inset-0 bg-black pointer-events-none transition-opacity duration-1000 z-20"></div>
      
      <!-- Hint -->
      <div id="pattern-hint" class="absolute bottom-10 z-30 bg-black/80 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 text-white/70 text-xs tracking-[0.3em] font-light animate-pulse pointer-events-none opacity-0 transition-opacity duration-1000">
        SEARCH THE DARKNESS
      </div>

      <!-- Reload Button -->
      <button id="pattern-reload" class="absolute top-8 right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 z-40 transition-colors cursor-pointer text-white/50 hover:text-cyan-400">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
        </svg>
      </button>
    </div>
  `;

  // Elements
  const wrapper = container.querySelector('#pattern-wrapper');
  const bg = container.querySelector('#pattern-bg');
  const textEl = container.querySelector('#secret-text');
  const textLayer = container.querySelector('#hidden-layer'); // Wrapper for text
  const loader = container.querySelector('#pattern-loader');
  const flashlight = container.querySelector('#flashlight');
  const hint = container.querySelector('#pattern-hint');
  const reloadBtn = container.querySelector('#pattern-reload');

  let isRevealed = false;

  async function loadNewSecret() {
    isRevealed = false;
    loader.style.opacity = '1';
    loader.style.pointerEvents = 'auto'; // Block interaction while loading
    textLayer.style.opacity = '0';
    hint.style.opacity = '0';

    try {
      // 1. Pick Quote
      const quoteData = PRIVATE_QUOTES[Math.floor(Math.random() * PRIVATE_QUOTES.length)];
      textEl.innerHTML = `"${quoteData.content}" <br><span class="text-sm md:text-lg block mt-6 text-cyan-400 font-normal tracking-wide">— ${quoteData.author}</span>`;

      // 2. Load Image
      const seed = Math.floor(Math.random() * 1000);
      const imageUrl = `https://picsum.photos/seed/${seed}/1920/1080?grayscale&blur=2`;
      const fallbackUrl = `https://picsum.photos/id/10/1920/1080?grayscale&blur=2`;

      const img = new Image();
      let finished = false;

      const onFinish = (url) => {
        if (finished) return;
        finished = true;

        bg.style.backgroundImage = `url('${url}')`;

        // Hide loader & Reveal UI
        setTimeout(() => {
          loader.style.opacity = '0';
          loader.style.pointerEvents = 'none';
          textLayer.style.opacity = '1';
          hint.style.opacity = '1';
        }, 500);
      };

      img.onload = () => onFinish(imageUrl);
      img.onerror = () => onFinish(fallbackUrl);
      setTimeout(() => onFinish(fallbackUrl), 2500); // 2.5s Timeout

      img.src = imageUrl;

    } catch (e) {
      console.error(e); // Should not happen
      onFinish(`https://picsum.photos/id/10/1920/1080?grayscale&blur=2`);
    }
  }

  // Flashlight Effect
  function updateFlashlight(x, y) {
    // 200px radius hole
    flashlight.style.background = `radial-gradient(circle 250px at ${x}px ${y}px, transparent 0%, rgba(0,0,0,0.98) 100%)`;
  }

  // Initialize Flashlight Center
  wrapper.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    updateFlashlight(e.clientX - rect.left, e.clientY - rect.top);
  });

  // Reset on leave
  wrapper.addEventListener('mouseleave', () => {
    const rect = wrapper.getBoundingClientRect();
    updateFlashlight(rect.width / 2, rect.height / 2);
  });

  // Set initial flashlight to center
  setTimeout(() => {
    // We need to wait for layout? Just crude approximation
    updateFlashlight(window.innerWidth / 2, window.innerHeight / 2);
  }, 100);


  reloadBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    loadNewSecret();
  });

  // Start
  loadNewSecret();
}
