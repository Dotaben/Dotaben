/**
 * Sidenote and DropCap scripts
 * Ensures sidenotes are keyboard focusable for accessibility.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
