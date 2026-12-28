// Theme persistence and toggle
(function () {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const DARK = 'dark';
    const STORAGE_KEY = 'spendly-theme';
    const ICONS = { light: '🌙', dark: '☀️' };

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        toggle.textContent = ICONS[theme];
        localStorage.setItem(STORAGE_KEY, theme);
    }

    function getPreferredTheme() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'dark' || saved === 'light') return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? DARK : 'light';
    }

    setTheme(getPreferredTheme());

    toggle.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme');
        setTheme(current === DARK ? 'light' : DARK);
    });
})();

// Password show/hide toggle
(function () {
    const wrappers = document.querySelectorAll('.password-input-wrapper');
    wrappers.forEach(function (wrapper) {
        const input = wrapper.querySelector('input');
        const btn = wrapper.querySelector('.password-toggle');
        if (!input || !btn) return;
        btn.addEventListener('click', function () {
            const showing = input.type === 'text';
            input.type = showing ? 'password' : 'text';
            btn.textContent = showing ? '👁️' : '🙈';
            btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
        });
    });
})();

// Profile dropdown menu
(function () {
    const btn = document.querySelector('.profile-btn');
    const menu = document.querySelector('.dropdown-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const open = menu.style.display === 'block';
        menu.style.display = open ? 'none' : 'block';
    });

    document.addEventListener('click', function () {
        menu.style.display = 'none';
    });

    menu.addEventListener('click', function (e) {
        e.stopPropagation();
    });
})();

// Client-side validation hints for register form
(function () {
    const form = document.querySelector('form[action="/register"]');
    if (!form) return;

    const fields = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        password: document.getElementById('password'),
        confirm_password: document.getElementById('confirm_password'),
        terms: document.getElementById('terms'),
    };
    const errors = {
        name: document.getElementById('name-error'),
        email: document.getElementById('email-error'),
        password: document.getElementById('password-error'),
        confirm_password: document.getElementById('confirm-password-error'),
        terms: document.getElementById('terms-error'),
    };

    function clearErrors() {
        Object.values(errors).forEach(function (el) {
            if (el) el.textContent = '';
        });
    }

    function showError(field, message) {
        if (errors[field]) errors[field].textContent = message;
    }

    form.addEventListener('submit', function (e) {
        clearErrors();
        let valid = true;

        if (!fields.name.value.trim()) {
            showError('name', 'Full name is required.');
            valid = false;
        }
        if (!fields.email.value.trim()) {
            showError('email', 'Email address is required.');
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value)) {
            showError('email', 'Please enter a valid email address.');
            valid = false;
        }
        if (!fields.password.value) {
            showError('password', 'Password is required.');
            valid = false;
        }
        if (fields.password.value && fields.confirm_password.value !== fields.password.value) {
            showError('confirm_password', 'Passwords do not match.');
            valid = false;
        }
        if (!fields.terms.checked) {
            showError('terms', 'You must accept the Terms & Conditions.');
            valid = false;
        }

        if (!valid) {
            e.preventDefault();
        }
    });
})();
