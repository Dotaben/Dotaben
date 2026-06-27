/**
 * FocusMode Vanilla JS Implementation
 * Injects a toggle button and manages the .focus-mode-active class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Look for a container, but fallback to body if none found
  const container = document.querySelector('.scriptorium-container') ||
                    document.querySelector('main') ||
                    document.body;

  const toggle = document.createElement('button');
  toggle.className = 'focus-mode-toggle';
  toggle.innerHTML = '📜'; // Scroll icon
  toggle.setAttribute('aria-label', 'Toggle Focus Mode');
  toggle.setAttribute('title', 'Focus Mode');

  document.body.appendChild(toggle);

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');

    if (document.body.classList.contains('focus-mode-active')) {
      toggle.innerHTML = '📖'; // Open book icon
    } else {
      toggle.innerHTML = '📜'; // Scroll icon
    }
  });
});
