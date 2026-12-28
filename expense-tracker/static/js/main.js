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
