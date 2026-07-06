/**
 * FocusMode.js
 * Toggles a focus mode state that simplifies the UI for reading.
 */
document.addEventListener('DOMContentLoaded', () => {
    const focusToggleButton = document.createElement('button');
    focusToggleButton.className = 'focus-mode-toggle';
    focusToggleButton.setAttribute('aria-label', 'Toggle Focus Mode');
    focusToggleButton.innerHTML = '📜'; // Scroll icon

    // Append to body
    document.body.appendChild(focusToggleButton);

    focusToggleButton.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');

        if (document.body.classList.contains('focus-mode-active')) {
            focusToggleButton.innerHTML = '📖'; // Open book icon
        } else {
            focusToggleButton.innerHTML = '📜';
        }
    });
});
