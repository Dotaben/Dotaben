/**
 * FocusMode Vanilla JS Implementation
 * Injects a global focus mode toggle and manages the focus mode state.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.createElement('button');
  toggle.className = 'focus-mode-toggle';
  toggle.innerHTML = '📜'; // Scroll icon
  toggle.setAttribute('aria-label', 'Toggle Focus Mode');
  toggle.title = 'Toggle Focus Mode';

  // Style for the toggle button (minimalist fixed button)
  Object.assign(toggle.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    zIndex: '3000',
    background: 'var(--color-parchment)',
    border: '1px solid var(--color-oxblood)',
    color: 'var(--color-oxblood)',
    borderRadius: '50%',
    width: '3rem',
    height: '3rem',
    fontSize: '1.5rem',
    cursor: 'pointer',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease'
  });

  document.body.appendChild(toggle);

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');
    if (document.body.classList.contains('focus-mode-active')) {
      toggle.innerHTML = '📖'; // Open book icon
    } else {
      toggle.innerHTML = '📜';
    }
  });
});
