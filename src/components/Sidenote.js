/**
 * Sidenote component logic
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        // Ensure keyboard accessibility
        if (!note.hasAttribute('tabindex')) {
            note.setAttribute('tabindex', '0');
        }
    });
});
