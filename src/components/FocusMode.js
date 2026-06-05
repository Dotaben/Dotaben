/**
 * FocusMode Vanilla JS Implementation
 * Injects a toggle button and manages the .focus-mode-active state.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.innerHTML = '📜'; // Scroll icon

    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        if (document.body.classList.contains('focus-mode-active')) {
            toggle.innerHTML = '📖'; // Open book icon
        } else {
            toggle.innerHTML = '📜';
        }
    });
});
