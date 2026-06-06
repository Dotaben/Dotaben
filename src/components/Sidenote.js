/**
 * Sidenote and DropCap scripts (if needed)
 * Most styling is handled via CSS, but we can add dynamic positioning for sidenotes if needed.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Add tabindex="0" to all sidenotes for accessibility
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
