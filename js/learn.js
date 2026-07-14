// ==========================================================================
// Ambient particle field
// ==========================================================================
const particleField = document.getElementById('particleField');
if (particleField) {
    const count = 40;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'particle';
        const left = Math.random() * 100;
        const duration = 10 + Math.random() * 20;
        const delay = Math.random() * 20;
        const drift = (Math.random() * 80 - 40).toFixed(0) + 'px';
        const size = (1.5 + Math.random() * 2.5).toFixed(1) + 'px';
        p.style.left = left + 'vw';
        p.style.width = size;
        p.style.height = size;
        p.style.setProperty('--drift', drift);
        p.style.animationDuration = duration + 's';
        p.style.animationDelay = delay + 's';
        particleField.appendChild(p);
    }
}

// ==========================================================================
// Navbar scroll state
// ==========================================================================
const navbar = document.getElementById('navbar');
function handleScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}
window.addEventListener('scroll', handleScroll);
handleScroll();

// ==========================================================================
// Magnetic effect on buttons
// ==========================================================================
document.querySelectorAll('.btn-cta-gold, .btn-cta-outline, .btn-primary, .btn-login').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});

// ==========================================================================
// Scroll reveal (IntersectionObserver)
// ==========================================================================
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealEls.forEach((el) => revealObserver.observe(el));

// ==========================================================================
// Animated counters (2s, easing, triggered on scroll into view)
// ==========================================================================
function easeOutQuad(t) { return t * (2 - t); }

function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
    const duration = 2000;
    const start = performance.now();

    function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutQuad(progress);
        const value = target * eased;
        el.textContent = value.toFixed(decimals) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

const counterEls = document.querySelectorAll('.stat-number[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.4 });

counterEls.forEach((el) => counterObserver.observe(el));
