/**
 * FocusMode Vanilla JS Implementation
 * Dynamically injects a toggle button and manages the focus mode state.
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'focus-mode-toggle';
  toggleBtn.innerHTML = '📜';
  toggleBtn.title = 'Toggle Focus Mode';
  toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');

  // Style the button
  Object.assign(toggleBtn.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-parchment)',
    border: '2px solid var(--color-oxblood)',
    color: 'var(--color-oxblood)',
    fontSize: '1.5rem',
    cursor: 'pointer',
    zIndex: '2500',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease'
  });

  document.body.appendChild(toggleBtn);

  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('focus-mode-active');
    if (document.body.classList.contains('focus-mode-active')) {
      toggleBtn.innerHTML = '📖';
    } else {
      toggleBtn.innerHTML = '📜';
    }
  });

  // Hover effects
  toggleBtn.addEventListener('mouseenter', () => {
    toggleBtn.style.transform = 'scale(1.1)';
    toggleBtn.style.backgroundColor = 'var(--color-oxblood)';
    toggleBtn.style.color = 'white';
  });
  toggleBtn.addEventListener('mouseleave', () => {
    toggleBtn.style.transform = 'scale(1)';
    toggleBtn.style.backgroundColor = 'var(--color-parchment)';
    toggleBtn.style.color = 'var(--color-oxblood)';
  });
});
