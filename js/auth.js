// ==========================================================================
// Password visibility toggles
// ==========================================================================
document.querySelectorAll('.toggle-visibility').forEach((btn) => {
    btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const input = document.getElementById(targetId);
        const icon = btn.querySelector('i');
        if (!input) return;

        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
            btn.setAttribute('aria-label', 'Hide password');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
            btn.setAttribute('aria-label', 'Show password');
        }
    });
});

// ==========================================================================
// Generic field-error helpers
// ==========================================================================
function showError(input, show) {
    const hint = document.querySelector(`.field-error[data-for="${input.id}"]`);
    if (hint) hint.style.display = show ? 'block' : 'none';
    input.closest('.input-wrap').style.borderColor = '';
    if (show) {
        input.style.borderColor = '#e08a6b';
    } else {
        input.style.borderColor = '';
    }
}

function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// ==========================================================================
// LOGIN FORM
// ==========================================================================
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail');
        const password = document.getElementById('loginPassword');

        let valid = true;
        if (!isValidEmail(email.value)) { showError(email, true); valid = false; } else { showError(email, false); }
        if (!password.value) { showError(password, true); valid = false; } else { showError(password, false); }

        if (valid) {
            // Hook up real authentication here.
            console.log('Login submitted', { email: email.value, remember: loginForm.remember.checked });
        }
    });
}

// ==========================================================================
// REGISTER FORM
// ==========================================================================
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    const passwordInput = document.getElementById('registerPassword');
    const confirmInput = document.getElementById('confirmPassword');
    const strengthMeter = document.getElementById('strengthMeter');
    const strengthLabel = document.getElementById('strengthLabel');
    const strengthBars = strengthMeter ? strengthMeter.querySelectorAll('span') : [];
    const strengthColors = ['#e08a6b', '#e0b96b', '#d4af37', '#6bdc9c'];
    const strengthText = ['Weak', 'Fair', 'Good', 'Strong'];

    function scorePassword(value) {
        let score = 0;
        if (value.length >= 8) score++;
        if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
        if (/\d/.test(value)) score++;
        if (/[^A-Za-z0-9]/.test(value)) score++;
        return Math.min(score, 4);
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            const score = scorePassword(passwordInput.value);
            strengthBars.forEach((bar, i) => {
                bar.style.background = i < score ? strengthColors[score - 1] : 'rgba(255,255,255,.08)';
            });
            strengthLabel.textContent = passwordInput.value
                ? `Password strength: ${strengthText[Math.max(score - 1, 0)]}`
                : 'Use 8+ characters with a mix of letters, numbers & symbols.';
        });
    }

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('registerEmail');
        let valid = true;

        if (!isValidEmail(email.value)) { showError(email, true); valid = false; } else { showError(email, false); }

        if (passwordInput.value.length < 8) {
            valid = false;
        }

        if (confirmInput.value !== passwordInput.value || !confirmInput.value) {
            showError(confirmInput, true);
            valid = false;
        } else {
            showError(confirmInput, false);
        }

        if (!document.getElementById('termsCheck').checked) {
            valid = false;
        }

        if (valid) {
            const card = document.getElementById('registerCard');
            card.classList.add('is-success');
            document.querySelectorAll('.auth-form-fields').forEach(el => el.style.display = 'none');
            document.getElementById('registerSuccess').classList.add('active');
        }
    });
}

// ==========================================================================
// FORGOT PASSWORD FORM
// ==========================================================================
const forgotForm = document.getElementById('forgotForm');
if (forgotForm) {
    forgotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('forgotEmail');

        if (!isValidEmail(email.value)) {
            showError(email, true);
            return;
        }
        showError(email, false);

        document.getElementById('sentToEmail').textContent = email.value;
        document.querySelectorAll('.auth-form-fields').forEach(el => el.style.display = 'none');
        document.querySelector('.back-link').style.display = 'none';
        document.getElementById('forgotSuccess').classList.add('active');
    });

    const resendLink = document.getElementById('resendLink');
    if (resendLink) {
        resendLink.addEventListener('click', (e) => {
            e.preventDefault();
            resendLink.textContent = 'Link resent';
            setTimeout(() => { resendLink.textContent = 'Resend the link'; }, 3000);
        });
    }
}
