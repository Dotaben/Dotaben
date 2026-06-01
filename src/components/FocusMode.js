/**
 * FocusMode Vanilla JS Implementation
 * Manages Focus Mode by toggling a class on the body and providing a toggle button.
 */
document.addEventListener('DOMContentLoaded', () => {
  const focusToggle = document.createElement('button');
  focusToggle.className = 'focus-mode-toggle';
  focusToggle.innerHTML = '📜'; // Scroll icon for Focus Mode
  focusToggle.setAttribute('aria-label', 'Toggle Focus Mode');
  focusToggle.title = 'Toggle Focus Mode';

  document.body.appendChild(focusToggle);

  focusToggle.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');
  });
});
