/**
 * Discloner Main JS - Fase 1
 * Interações e Animações Fluidas (iOS Inspired)
 */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollReveal();
    // initDynamicIsland() removido temporariamente para estabilidade
});

/**
 * Sistema de Partículas Ambientais
 */
function initParticles() {
    const canvas = document.getElementById('particleBackground');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width, height;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
            this.alpha = Math.random() * 0.5 + 0.1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 0, 0, ${this.alpha})`;
            ctx.fill();
        }
    }

    function createParticles() {
        const count = Math.floor(width / 15);
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    createParticles();
    animate();
}

/**
 * Scroll Reveal Animações (Apple Style)
 */
function initScrollReveal() {
    const options = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, options);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/**
 * Efeito de Contração/Expansão da Dynamic Island no Scroll
 */
function initDynamicIsland() {
    const nav = document.querySelector('.dynamic-island');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 100) {
            nav.style.transform = `translateX(-50%) scale(0.95)`;
            nav.style.top = '16px';
            nav.style.borderRadius = '30px';
        } else {
            nav.style.transform = `translateX(-50%) scale(1)`;
            nav.style.top = '24px';
            nav.style.borderRadius = '40px';
        }

        lastScroll = currentScroll;
    });
}
