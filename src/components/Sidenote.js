/**
 * Sidenote and DropCap scripts
 * Updates sidenotes to be keyboard focusable.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
