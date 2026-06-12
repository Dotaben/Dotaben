/**
 * FocusMode Vanilla JS Implementation
 * Injects a global toggle button and manages the .focus-mode-active state on <body>.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.innerHTML = '📜'; // Scroll icon
    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        if (document.body.classList.contains('focus-mode-active')) {
            toggleBtn.innerHTML = '📖'; // Open book icon
        } else {
            toggleBtn.innerHTML = '📜';
        }
    });
});
