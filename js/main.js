// ==========================================================================
// Navbar scroll state
// ==========================================================================
const navbar = document.getElementById('navbar');

function handleScroll() {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}
window.addEventListener('scroll', handleScroll);
handleScroll();

// ==========================================================================
// Magnetic effect on CTA buttons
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
// Hero artwork tilt on mouse move (adds to the float3D CSS animation)
// ==========================================================================
const heroArtwork = document.getElementById('heroArtwork');
const heroSection = document.querySelector('.hero-section');

if (heroArtwork && heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroArtwork.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
    });

    heroSection.addEventListener('mouseleave', () => {
        heroArtwork.style.transform = '';
    });
}

