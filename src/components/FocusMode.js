/**
 * FocusMode Component
 * Manages the focus mode state and injects the toggle button.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.innerHTML = '📜';
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.title = 'Focus Mode';

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        const isActive = document.body.classList.contains('focus-mode-active');
        toggleBtn.innerHTML = isActive ? '📖' : '📜';
    });

    document.body.appendChild(toggleBtn);
});
