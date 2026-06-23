/**
 * Sidenote component logic
 * Ensures sidenotes are accessible and properly initialized.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        // Make sidenotes keyboard focusable
        note.setAttribute('tabindex', '0');
    });
});
