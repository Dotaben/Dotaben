/**
 * Sidenote Component
 * Ensures accessibility and focusability for marginalia.
 */
document.addEventListener('DOMContentLoaded', () => {
    const sidenotes = document.querySelectorAll('.sidenote');
    sidenotes.forEach(note => {
        note.setAttribute('tabindex', '0');
        // Ensure visibility on focus if needed
        note.addEventListener('focus', () => {
            note.style.borderColor = 'var(--color-oxblood)';
            note.style.backgroundColor = 'rgba(139, 0, 0, 0.05)';
        });
        note.addEventListener('blur', () => {
            note.style.borderColor = '';
            note.style.backgroundColor = '';
        });
    });
});
