/**
 * FocusMode.js
 * Toggles focus mode by adding/removing the .focus-mode-active class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
    const focusBtn = document.createElement('button');
    focusBtn.className = 'focus-mode-toggle';
    focusBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    focusBtn.innerHTML = '📜';
    document.body.appendChild(focusBtn);

    focusBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        if (document.body.classList.contains('focus-mode-active')) {
            focusBtn.innerHTML = '📖';
        } else {
            focusBtn.innerHTML = '📜';
        }
    });
});
