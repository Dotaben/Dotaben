/**
 * Focus Mode Vanilla JS Implementation
 * Injects a toggle button and manages the .focus-mode-active class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.scriptorium-container');
  if (!container) return;

  // Create the toggle button
  const toggle = document.createElement('button');
  toggle.className = 'focus-mode-toggle';
  toggle.innerHTML = '📜'; // Scroll icon for Focus Mode
  toggle.setAttribute('aria-label', 'Toggle Focus Mode');
  toggle.setAttribute('title', 'Focus Mode');

  document.body.appendChild(toggle);

  // Handle click event
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');

    // Provide visual feedback on the button if needed
    if (document.body.classList.contains('focus-mode-active')) {
      toggle.style.boxShadow = '0 0 10px var(--color-oxblood)';
    } else {
      toggle.style.boxShadow = '';
    }
  });
});
