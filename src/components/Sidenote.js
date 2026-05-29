/**
 * Sidenote Vanilla JS Implementation
 * Ensures marginalia are keyboard focusable and handles responsiveness if needed.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');

    sidenotes.forEach(note => {
        // Accessibility: Ensure marginalia are keyboard focusable
        note.setAttribute('tabindex', '0');

        // Optional: Add ARIA role
        note.setAttribute('role', 'note');
    });
});
