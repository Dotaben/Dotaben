/**
 * FocusMode Vanilla JS Implementation
 * Dynamically injects a focus mode toggle and manages the body class.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.createElement('button');
  toggle.className = 'focus-mode-toggle';
  toggle.innerHTML = '📜';
  toggle.setAttribute('aria-label', 'Toggle Focus Mode');
  toggle.setAttribute('title', 'Toggle Focus Mode');

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');

    // Update icon or visual state if needed
    if (document.body.classList.contains('focus-mode-active')) {
      toggle.style.opacity = '0.5';
    } else {
      toggle.style.opacity = '1';
    }
  });

  document.body.appendChild(toggle);
});
