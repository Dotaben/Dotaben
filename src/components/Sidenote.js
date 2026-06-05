/**
 * Sidenote Accessibility Implementation
 * Ensures sidenotes are keyboard focusable.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
