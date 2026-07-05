/**
 * Focus Mode Component
 * Toggles a distraction-free reading mode.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.innerHTML = '📜';

    // Robust injection target selection
    const target = document.querySelector('.scriptorium-container') ||
                   document.querySelector('main') ||
                   document.body;

    target.appendChild(toggle);

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        const isActive = document.body.classList.contains('focus-mode-active');
        toggle.innerHTML = isActive ? '📖' : '📜';
    });
});
