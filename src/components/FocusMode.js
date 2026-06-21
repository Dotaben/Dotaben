/**
 * FocusMode Vanilla JS Implementation
 * Toggles a '.focus-mode-active' class on the <body>.
 * Injects a fixed floating button.
 */
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.innerHTML = '📜'; // Initial scroll icon
    toggleBtn.title = 'Toggle Focus Mode';

    // Style the toggle button
    Object.assign(toggleBtn.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: '3000',
        background: 'var(--color-oxblood)',
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        fontSize: '1.5rem',
        cursor: 'pointer',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
        transition: 'transform 0.2s ease'
    });

    toggleBtn.addEventListener('mouseenter', () => {
        toggleBtn.style.transform = 'scale(1.1)';
    });
    toggleBtn.addEventListener('mouseleave', () => {
        toggleBtn.style.transform = 'scale(1)';
    });

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        const isActive = document.body.classList.contains('focus-mode-active');
        toggleBtn.innerHTML = isActive ? '📖' : '📜'; // Book icon if active, scroll if not
    });

    document.body.appendChild(toggleBtn);
});
