/**
 * FocusMode Vanilla JS Implementation
 * Toggles a focus mode by adding/removing a class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.createElement('button');
    toggleButton.className = 'focus-mode-toggle';
    toggleButton.innerHTML = '📜';
    toggleButton.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleButton.title = 'Toggle Focus Mode';

    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');

        // Visual feedback
        if (document.body.classList.contains('focus-mode-active')) {
            toggleButton.style.backgroundColor = 'var(--color-inked-charcoal)';
        } else {
            toggleButton.style.backgroundColor = 'var(--color-oxblood)';
        }
    });

    document.body.appendChild(toggleButton);
});
