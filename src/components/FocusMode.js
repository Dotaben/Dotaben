/**
 * FocusMode Vanilla JS Implementation
 * Manages the '.focus-mode-active' class on the <body> and injects a toggle button.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Create the toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'focus-mode-toggle';
    toggleBtn.setAttribute('aria-label', 'Toggle Focus Mode');
    toggleBtn.setAttribute('title', 'Focus Mode');
    toggleBtn.innerHTML = '📜'; // Using a more manuscript-appropriate icon

    // Style the button via JS or CSS - ideally CSS but let's add minimal here
    Object.assign(toggleBtn.style, {
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: '1002',
        background: 'var(--color-oxblood)',
        color: 'white',
        border: 'none',
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        cursor: 'pointer',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
        transition: 'transform 0.3s ease'
    });

    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('focus-mode-active');
        if (document.body.classList.contains('focus-mode-active')) {
            toggleBtn.style.transform = 'scale(1.1)';
            toggleBtn.style.backgroundColor = 'var(--color-inked-charcoal)';
        } else {
            toggleBtn.style.transform = 'scale(1)';
            toggleBtn.style.backgroundColor = 'var(--color-oxblood)';
        }
    });
});
