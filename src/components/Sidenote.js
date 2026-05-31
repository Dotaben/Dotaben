/**
 * Sidenote and DropCap scripts
 * Most styling is handled via CSS, but we add dynamic enhancements here.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Ensure all sidenotes are keyboard focusable for accessibility
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
