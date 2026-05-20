/**
 * FocusMode Vanilla JS Implementation
 * Toggles the .focus-mode-active class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
  const focusModeButton = document.createElement('button');
  focusModeButton.innerText = '👁 Focus Mode';
  focusModeButton.setAttribute('aria-label', 'Toggle Focus Mode');
  focusModeButton.className = 'focus-mode-toggle';

  // Style the button
  Object.assign(focusModeButton.style, {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    zIndex: '1002',
    backgroundColor: 'var(--color-oxblood)',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    cursor: 'pointer',
    fontFamily: 'var(--font-serif-en)',
    borderRadius: '4px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
  });

  focusModeButton.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');
    if (document.body.classList.contains('focus-mode-active')) {
      focusModeButton.innerText = '📖 Exit Focus';
    } else {
      focusModeButton.innerText = '👁 Focus Mode';
    }
  });

  document.body.appendChild(focusModeButton);
});
