/**
 * FocusMode Vanilla JS Implementation
 * Manages the focus mode toggle and state.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.innerHTML = '🔍';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.title = 'Toggle Focus Mode';

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
    });

    document.body.appendChild(toggle);
});
