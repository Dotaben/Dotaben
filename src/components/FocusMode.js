/**
 * FocusMode Vanilla JS Implementation
 * Toggles a focus mode by adding/removing a class to the body.
 * Injects a fixed toggle button into the DOM.
 */
document.addEventListener('DOMContentLoaded', () => {
    const focusButton = document.createElement('button');
    focusButton.className = 'focus-mode-toggle';
    focusButton.setAttribute('aria-label', 'Toggle Focus Mode');
    focusButton.innerHTML = '📜'; // Default icon (scroll)
    document.body.appendChild(focusButton);

    focusButton.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');

        if (document.body.classList.contains('focus-mode-active')) {
            focusButton.innerHTML = '📖'; // Focus mode icon (open book)
        } else {
            focusButton.innerHTML = '📜';
        }
    });
});
