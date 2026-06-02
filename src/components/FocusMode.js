/**
 * FocusMode Vanilla JS Implementation
 * Injects a toggle button and manages the focus mode state.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.innerHTML = '📜';
    toggle.className = 'focus-mode-toggle';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.title = 'Focus Mode';
    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
    });
});
