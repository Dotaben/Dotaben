/**
 * FocusMode Vanilla JS Implementation
 * Dynamically injects a toggle button and manages the .focus-mode-active class.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'focus-mode-toggle';
  toggleBtn.innerHTML = '📜';
  toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
  toggleBtn.setAttribute('title', 'Focus Mode');
  document.body.appendChild(toggleBtn);

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');
  });
});
