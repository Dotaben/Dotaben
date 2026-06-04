/**
 * FocusMode.js
 * Toggles a focus mode by adding/removing a class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.innerHTML = '📜';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.title = 'Focus Mode';

    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        if (document.body.classList.contains('focus-mode-active')) {
            toggle.innerHTML = '📖';
        } else {
            toggle.innerHTML = '📜';
        }
    });
});
