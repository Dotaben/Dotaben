/**
 * Focus Mode Component
 * Toggles a focus-oriented reading environment.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Create toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.innerHTML = '📜'; // Scroll icon

    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');

        if (document.body.classList.contains('focus-mode-active')) {
            toggleBtn.innerHTML = '📖'; // Open book icon
            toggleBtn.setAttribute('title', 'Exit Focus Mode');
        } else {
            toggleBtn.innerHTML = '📜'; // Scroll icon
            toggleBtn.setAttribute('title', 'Enter Focus Mode');
        }
    });
});
