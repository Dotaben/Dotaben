/**
 * FocusMode.js - Digital Scriptorium
 * Toggles a focused reading mode by hiding peripheral elements.
 */
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.innerHTML = '📜';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.title = 'Toggle Focus Mode';

    // Robustness check for injection point
    const container = document.querySelector('.scriptorium-container') ||
                      document.querySelector('main') ||
                      body;

    container.prepend(toggle);

    toggle.addEventListener('click', () => {
        body.classList.toggle('focus-mode-active');

        if (body.classList.contains('focus-mode-active')) {
            toggle.innerHTML = '📖';
        } else {
            toggle.innerHTML = '📜';
        }
    });
});
