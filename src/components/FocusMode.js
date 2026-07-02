/**
 * FocusMode.js
 * Injects a toggle button and manages the .focus-mode-active class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.scriptorium-container') || document.querySelector('main') || document.body;

  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'focus-mode-toggle';
  toggleBtn.innerHTML = '📜'; // Scroll icon
  toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
  toggleBtn.title = 'Focus Mode';

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');
    if (document.body.classList.contains('focus-mode-active')) {
      toggleBtn.innerHTML = '📖'; // Open book icon
    } else {
      toggleBtn.innerHTML = '📜';
    }
  });

  container.appendChild(toggleBtn);
});
