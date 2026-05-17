/**
 * Focus Mode Vanilla JS Implementation
 * Injects a focus mode toggle and handles the .focus-mode-active class on body.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Create the toggle button
    const toggle = document.createElement('button');
    toggle.className = 'focus-mode-toggle';
    toggle.setAttribute('aria-label', 'Toggle Focus Mode');
    toggle.setAttribute('title', 'Focus Mode');
    toggle.innerHTML = '🔍'; // Using the search icon as a focus/zoom metaphor

    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');

        // Update ARIA label for accessibility
        const isActive = document.body.classList.contains('focus-mode-active');
        toggle.setAttribute('aria-pressed', isActive);

        if (isActive) {
            console.log('Focus Mode activated');
        } else {
            console.log('Focus Mode deactivated');
        }
    });
});
