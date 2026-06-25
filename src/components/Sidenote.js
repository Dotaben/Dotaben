/**
 * Sidenote and DropCap scripts (if needed)
 * Most styling is handled via CSS, but we can add dynamic positioning for sidenotes if needed.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        if (!note.hasAttribute('tabindex')) {
            note.setAttribute('tabindex', '0');
        }
    });
});
