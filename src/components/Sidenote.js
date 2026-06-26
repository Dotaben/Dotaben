/**
 * Sidenote Vanilla JS Implementation
 * Adds accessibility features to sidenotes.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
