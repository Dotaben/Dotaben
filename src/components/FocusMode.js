/**
 * FocusMode.js
 * Manages global Focus Mode by toggling a class on the body and injecting a toggle button.
 */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.scriptorium-container') || document.querySelector('main') || document.body;
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'focus-mode-toggle';
  toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
  toggleBtn.innerHTML = '📜'; // Initial icon

  document.body.appendChild(toggleBtn);

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');
    if (document.body.classList.contains('focus-mode-active')) {
      toggleBtn.innerHTML = '📖';
    } else {
      toggleBtn.innerHTML = '📜';
    }
  });
});
