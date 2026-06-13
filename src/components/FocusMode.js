/**
 * FocusMode Vanilla JS Implementation
 * Toggles focus mode across the entire article.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.innerHTML = '📜';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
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
