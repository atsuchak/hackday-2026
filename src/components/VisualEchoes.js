
export function initVisualEchoes(container) {
    container.innerHTML = `<canvas id="echo-canvas" class="w-full h-full block touch-none cursor-crosshair"></canvas>`;
    const canvas = container.querySelector('canvas');
    const ctx = canvas.getContext('2d');

    let width, height;
    let particles = [];
    let hue = 0;

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 5 + 1;
            this.speedX = Math.random() * 3 - 1.5;
            this.speedY = Math.random() * 3 - 1.5;
            this.color = `hsl(${hue}, 100%, 50%)`;
            this.life = 100; // Life in frames
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Shrink
            if (this.size > 0.2) this.size -= 0.1;

            this.life--;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function resize() {
        if (container.clientWidth === 0 || container.clientHeight === 0) return;
        width = canvas.width = container.clientWidth;
        height = canvas.height = container.clientHeight;
    }

    function handleInput(x, y) {
        // Spawn particles
        for (let i = 0; i < 5; i++) {
            particles.push(new Particle(x, y));
        }
    }

    function animate() {
        // Trail effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, width, height);

        particles.forEach((p, index) => {
            p.update();
            p.draw();
            if (p.life <= 0 || p.size <= 0.2) {
                particles.splice(index, 1);
            }
        });

        hue += 2;
        if (container.offsetParent !== null) { // Only animate if visible
            requestAnimationFrame(animate);
        }
    }

    // Events
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        handleInput(e.clientX - rect.left, e.clientY - rect.top);
    });

    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Explosion
        for (let i = 0; i < 20; i++) {
            particles.push(new Particle(x, y));
        }
    });

    // Init
    resize();
    animate();

    // Re-trigger animate when tab becomes active/visible
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === "attributes" && mutation.attributeName === "class") {
                if (!container.classList.contains("hidden")) {
                    resize();
                    animate();
                    // Add hint overlay that fades out
                    showHint();
                }
            }
        });
    });

    observer.observe(container, { attributes: true });

    function showHint() {
        // Remove existing hint if any
        const existing = container.querySelector('.hint-overlay');
        if (existing) existing.remove();

        const hint = document.createElement('div');
        hint.className = 'hint-overlay absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-1000';
        hint.innerHTML = '<h2 class="text-4xl font-light text-white/20 tracking-[0.5em] uppercase">Paint the Silence</h2>';
        container.appendChild(hint);

        setTimeout(() => {
            hint.classList.add('opacity-0');
            setTimeout(() => hint.remove(), 1000);
        }, 1500);
    }
}
