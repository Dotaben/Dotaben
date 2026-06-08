/**
 * FocusMode Vanilla JS Implementation
 * Injects a toggle button and manages the .focus-mode-active class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.innerHTML = '📜'; // Default scroll icon

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        if (document.body.classList.contains('focus-mode-active')) {
            toggle.innerHTML = '📖'; // Open book icon when active
        } else {
            toggle.innerHTML = '📜';
        }
    });

    document.body.appendChild(toggle);
});
