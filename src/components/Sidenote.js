/**
 * Sidenote.js
 * Ensures sidenotes are accessible and properly managed.
 */
document.addEventListener('DOMContentLoaded', () => {
  const sidenotes = document.querySelectorAll('.sidenote');
  sidenotes.forEach(note => {
    note.setAttribute('tabindex', '0');
  });
});
