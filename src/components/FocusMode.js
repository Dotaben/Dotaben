/**
 * Focus Mode Vanilla JS Implementation
 * Manages the Focus Mode toggle and body classes.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.createElement('button');
  toggleButton.innerHTML = '🔍';
  toggleButton.className = 'focus-mode-toggle';
  toggleButton.setAttribute('aria-label', 'Toggle Focus Mode');
  toggleButton.title = 'Toggle Focus Mode';

  document.body.appendChild(toggleButton);

  toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');
  });
});
