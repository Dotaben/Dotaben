/**
 * FocusMode.js
 * Manages the global Focus Mode for the Digital Scriptorium.
 */
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.scriptorium-container') || document.querySelector('main') || document.body;

    // Create toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.innerHTML = '📜'; // Default icon

    container.appendChild(toggleBtn);

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');

        if (document.body.classList.contains('focus-mode-active')) {
            toggleBtn.innerHTML = '📖';
            toggleBtn.setAttribute('title', 'Exit Focus Mode');
        } else {
            toggleBtn.innerHTML = '📜';
            toggleBtn.setAttribute('title', 'Enter Focus Mode');
        }
    });
});
