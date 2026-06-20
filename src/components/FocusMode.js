/**
 * FocusMode Vanilla JS Implementation
 * Injects a focus mode toggle and manages body classes.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.createElement('button');
  toggle.className = 'focus-mode-toggle';
  toggle.setAttribute('aria-label', 'Toggle Focus Mode');
  toggle.innerHTML = '📜'; // Default: scroll icon
  document.body.appendChild(toggle);

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');

    if (document.body.classList.contains('focus-mode-active')) {
      toggle.innerHTML = '📖'; // Active: open book icon
    } else {
      toggle.innerHTML = '📜';
    }
  });
});
