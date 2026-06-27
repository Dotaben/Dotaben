/**
 * Sidenote Vanilla JS Implementation
 * Adds accessibility features and dynamic behaviors to sidenotes.
 */
document.addEventListener('DOMContentLoaded', () => {
  const sidenotes = document.querySelectorAll('.sidenote');

  sidenotes.forEach(note => {
    // Make sidenotes keyboard focusable
    note.setAttribute('tabindex', '0');
  });
});
