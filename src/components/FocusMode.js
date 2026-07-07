/**
 * Focus Mode Vanilla JS Implementation
 * Toggles a global focus mode state on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
    const focusModeBtn = document.createElement('button');
    focusModeBtn.className = 'focus-mode-toggle';
    focusModeBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    focusModeBtn.innerHTML = '📜'; // Default icon (scroll)

    document.body.appendChild(focusModeBtn);

    focusModeBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');

        if (document.body.classList.contains('focus-mode-active')) {
            focusModeBtn.innerHTML = '📖'; // Focus mode icon (open book)
        } else {
            focusModeBtn.innerHTML = '📜'; // Default icon
        }
    });
});
