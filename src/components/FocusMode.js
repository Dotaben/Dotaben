/**
 * FocusMode Vanilla JS Implementation
 * Injects a toggle button and manages the .focus-mode-active class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'focus-mode-toggle';
  toggleBtn.innerHTML = '📜';
  toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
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
