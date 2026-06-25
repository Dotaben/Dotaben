/**
 * Focus Mode Component
 * Toggles a focused reading experience.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.createElement('button');
    toggleButton.className = 'focus-mode-toggle';
    toggleButton.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleButton.innerHTML = '📜'; // Scroll icon
    document.body.appendChild(toggleButton);

    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        if (document.body.classList.contains('focus-mode-active')) {
            toggleButton.innerHTML = '📖'; // Open book icon
        } else {
            toggleButton.innerHTML = '📜';
        }
    });
});
