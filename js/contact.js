// ==========================================================================
// Ambient particle field (50 particles, random 10-30s drift upward)
// ==========================================================================
const particleField = document.getElementById('particleField');
if (particleField) {
    const count = 50;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'particle';
        const left = Math.random() * 100;
        const duration = 10 + Math.random() * 20; // 10-30s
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
// Tilt effect on info cards
// ==========================================================================
document.querySelectorAll('.info-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ==========================================================================
// Character counter for message field
// ==========================================================================
const messageField = document.getElementById('message');
const charCount = document.getElementById('charCount');
if (messageField && charCount) {
    const max = 600;
    messageField.addEventListener('input', () => {
        const len = messageField.value.length;
        charCount.textContent = `${len} / ${max}`;
        if (len > max) {
            messageField.value = messageField.value.slice(0, max);
        }
    });
}

// ==========================================================================
// FAQ accordion
// ==========================================================================
document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
        const item = question.closest('.faq-item');
        const answer = item.querySelector('.faq-answer');
        const isOpen = item.classList.contains('open');

        document.querySelectorAll('.faq-item.open').forEach((openItem) => {
            if (openItem !== item) {
                openItem.classList.remove('open');
                openItem.querySelector('.faq-answer').style.maxHeight = null;
            }
        });

        if (isOpen) {
            item.classList.remove('open');
            answer.style.maxHeight = null;
        } else {
            item.classList.add('open');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

// ==========================================================================
// Contact form submit
// ==========================================================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        let valid = true;
        const name = document.getElementById('contactName');
        const email = document.getElementById('contactEmail');
        const message = document.getElementById('message');

        [name, email, message].forEach((field) => {
            const errorEl = document.querySelector(`.field-error[data-for="${field.id}"]`);
            let bad = !field.value.trim();
            if (field === email) {
                bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
            }
            if (errorEl) errorEl.style.display = bad ? 'block' : 'none';
            field.style.borderColor = bad ? '#e08a6b' : '';
            if (bad) valid = false;
        });

        if (!valid) return;

        // Hook up real submission handling here.
        console.log('Contact form submitted', Object.fromEntries(new FormData(contactForm)));

        contactForm.style.display = 'none';
        document.getElementById('formSuccess').classList.add('active');
    });
}
