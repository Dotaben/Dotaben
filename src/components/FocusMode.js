/**
 * Focus Mode Implementation
 * Toggles a focus mode that centers text and hides distractions.
 */
document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'focus-mode-toggle';
  toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
  toggleBtn.innerHTML = '🔍'; // Using an icon or emoji for simplicity

  body.appendChild(toggleBtn);

  toggleBtn.addEventListener('click', () => {
    body.classList.toggle('focus-mode-active');

    // Accessibility update
    const isActive = body.classList.contains('focus-mode-active');
    toggleBtn.setAttribute('aria-pressed', isActive);

    // Optional: Log state for debugging
    console.log('Focus Mode:', isActive ? 'Enabled' : 'Disabled');
  });
});
