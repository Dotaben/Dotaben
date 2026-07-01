/**
 * FocusMode.js
 * Manages the global reading focus mode for the Digital Scriptorium.
 */
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const container = document.querySelector('.scriptorium-container');

    if (!container) return;

    // Create the toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.innerHTML = '📜'; // Default scroll icon
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.title = 'Toggle Focus Mode';

    toggleBtn.addEventListener('click', () => {
        const isActive = body.classList.toggle('focus-mode-active');
        toggleBtn.innerHTML = isActive ? '📖' : '📜';
    });

    body.appendChild(toggleBtn);
});
