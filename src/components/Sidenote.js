/**
 * Sidenote Accessibility and Alignment
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');

    sidenotes.forEach(note => {
        // Ensure sidenotes are keyboard focusable
        note.setAttribute('tabindex', '0');
    });
});
