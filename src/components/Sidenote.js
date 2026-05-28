/**
 * Sidenote and DropCap scripts (if needed)
 * Most styling is handled via CSS, but we can add dynamic positioning for sidenotes if needed.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Ensure all sidenotes are keyboard focusable for accessibility
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
