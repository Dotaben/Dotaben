/**
 * FocusMode Vanilla JS Implementation
 * Toggles a focus mode by adding/removing a class on the body.
 */
document.addEventListener('DOMContentLoaded', () => {
    const focusToggle = document.createElement('button');
    focusToggle.className = 'focus-mode-toggle';
    focusToggle.innerHTML = '📜'; // Scroll icon for normal mode
    focusToggle.setAttribute('aria-label', 'Toggle Focus Mode');
    focusToggle.title = 'Focus Mode';

    // Style the toggle button
    Object.assign(focusToggle.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: '2001',
        background: 'var(--color-oxblood)',
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        fontSize: '1.5rem',
        cursor: 'pointer',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.2s'
    });

    focusToggle.addEventListener('mouseenter', () => {
        focusToggle.style.transform = 'scale(1.1)';
    });
    focusToggle.addEventListener('mouseleave', () => {
        focusToggle.style.transform = 'scale(1)';
    });

    focusToggle.addEventListener('click', () => {
        const isActive = document.body.classList.toggle('focus-mode-active');
        focusToggle.innerHTML = isActive ? '📖' : '📜'; // Open book icon for focus mode
    });

    // Append to body
    document.body.appendChild(focusToggle);
});
