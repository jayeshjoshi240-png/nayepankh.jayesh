// Theme toggle implementation utilizing localized document theme tags
const themeToggleBtn = document.getElementById('theme-toggle');
const modeIcon = themeToggleBtn.querySelector('.mode-icon');

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let targetTheme = 'light';

    if (currentTheme !== 'dark') {
        targetTheme = 'dark';
        modeIcon.textContent = '☀️';
    } else {
        targetTheme = 'light';
        modeIcon.textContent = '🌙';
    }

    document.documentElement.setAttribute('data-theme', targetTheme);
});

// Fancy UI Addon: Scroll Intersection Observer for element fading on scroll
const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target); // Trigger only once
        }
    });
}, observerOptions);

// Target sections and interactive grids for fading effects
document.querySelectorAll('.interactive-card, .glass-card, .section-title').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    revealOnScrollObserver.observe(el);
});