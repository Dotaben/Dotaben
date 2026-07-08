/**
 * FocusMode.js
 * Manages the global focus mode for Digital Scriptorium articles.
 */
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.innerHTML = '📜'; // Scroll icon for initial state

    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => {
        body.classList.toggle('focus-mode-active');
        if (body.classList.contains('focus-mode-active')) {
            toggle.innerHTML = '📖'; // Open book icon for active focus mode
        } else {
            toggle.innerHTML = '📜';
        }
    });
});
