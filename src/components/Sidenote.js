/**
 * Sidenote Vanilla JS Implementation
 * Ensures marginalia are accessible and handles responsive behavior.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');

    sidenotes.forEach(note => {
        // Make sidenotes keyboard focusable
        note.setAttribute('tabindex', '0');

        // Add ARIA role
        note.setAttribute('role', 'complementary');
    });
});
