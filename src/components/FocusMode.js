/**
 * Global Focus Mode Implementation
 * Injects a toggle button and handles body classes.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.createElement('button');
  toggle.className = 'focus-mode-toggle';
  toggle.setAttribute('aria-label', 'Toggle Focus Mode');
  toggle.setAttribute('title', 'Toggle Focus Mode');
  toggle.innerHTML = '🔍'; // Magnifying glass icon as a simple representation

  document.body.appendChild(toggle);

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');

    // Update icon or state if needed
    if (document.body.classList.contains('focus-mode-active')) {
      toggle.style.opacity = '0.7';
    } else {
      toggle.style.opacity = '1';
    }
  });
});
