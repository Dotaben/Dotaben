/**
 * Sidenote.js
 * Enhances sidenotes with accessibility and dynamic features.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
