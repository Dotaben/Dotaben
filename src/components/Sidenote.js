/**
 * Sidenote Vanilla JS Implementation
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
