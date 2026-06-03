/**
 * Sidenote and DropCap scripts
 */
document.addEventListener('DOMContentLoaded', () => {
    // Ensure sidenotes are focusable for accessibility
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
    });
});
