/**
 * Sidenote Vanilla JS Implementation
 * Ensures all sidenotes are keyboard focusable for accessibility.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        if (!note.hasAttribute('tabindex')) {
            note.setAttribute('tabindex', '0');
        }
    });
});
