/**
 * FocusMode Vanilla JS Implementation
 * Toggles a global focus mode by adding/removing a class on the body.
 * Injects a toggle button into the DOM.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.innerHTML = '📜'; // Default scroll icon
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.setAttribute('title', 'Focus Mode');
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
