/**
 * Sidenote and DropCap scripts
 */
document.addEventListener('DOMContentLoaded', () => {
    // Ensure all sidenotes are keyboard focusable
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        if (!note.hasAttribute('tabindex')) {
            note.setAttribute('tabindex', '0');
        }
    });
});
