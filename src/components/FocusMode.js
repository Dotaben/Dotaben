/**
 * FocusMode Vanilla JS Implementation
 * Injects a focus mode toggle button and manages the .focus-mode-active class.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.innerHTML = '📜';
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.setAttribute('title', 'Focus Mode');

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
    });

    document.body.appendChild(toggleBtn);
});
