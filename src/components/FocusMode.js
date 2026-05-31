/**
 * FocusMode.js
 * Manages the "Focus Mode" experience by toggling a body class and injecting a toggle button.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Create the toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.innerHTML = '📜';
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.setAttribute('title', 'Focus Mode');

    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');

        // Provide visual feedback/state change if needed
        if (document.body.classList.contains('focus-mode-active')) {
            toggleBtn.style.opacity = '1';
            toggleBtn.style.backgroundColor = 'var(--color-oxblood)';
            toggleBtn.style.color = 'white';
        } else {
            toggleBtn.style.opacity = '0.7';
            toggleBtn.style.backgroundColor = 'transparent';
            toggleBtn.style.color = 'var(--color-oxblood)';
        }
    });
});
