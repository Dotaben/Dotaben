/**
 * FocusMode Vanilla JS Implementation
 * Dynamically injects a toggle button and manages focus mode state.
 */
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;

    // Create the toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.innerHTML = '📜'; // Default icon: scroll
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.title = 'Toggle Focus Mode';

    toggleBtn.addEventListener('click', () => {
        body.classList.toggle('focus-mode-active');
        const isActive = body.classList.contains('focus-mode-active');
        toggleBtn.innerHTML = isActive ? '📖' : '📜'; // Open book when active, scroll when not
    });

    body.appendChild(toggleBtn);
});
