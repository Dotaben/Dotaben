/**
 * FocusMode Component
 * Manages the global reading focus state.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.innerHTML = '📜'; // Scroll icon for parchment feel
    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        const isActive = document.body.classList.contains('focus-mode-active');
        toggle.innerHTML = isActive ? '📖' : '📜'; // Open book when active
    });
});
