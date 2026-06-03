/**
 * FocusMode Vanilla JS Implementation
 * Toggles a global focus mode to minimize distractions.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.createElement('button');
  toggle.className = 'focus-mode-toggle';
  toggle.innerHTML = '📜';
  toggle.setAttribute('aria-label', 'Toggle Focus Mode');
  toggle.style.position = 'fixed';
  toggle.style.bottom = '2rem';
  toggle.style.right = '2rem';
  toggle.style.zIndex = '3000';
  toggle.style.background = 'var(--color-oxblood)';
  toggle.style.color = 'white';
  toggle.style.border = 'none';
  toggle.style.borderRadius = '50%';
  toggle.style.width = '50px';
  toggle.style.height = '50px';
  toggle.style.fontSize = '1.5rem';
  toggle.style.cursor = 'pointer';
  toggle.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';

  document.body.appendChild(toggle);

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');
  });
});
