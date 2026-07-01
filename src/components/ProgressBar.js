/**
 * ProgressBar.js
 * Tracks scroll progress and updates the 'Scribe' red ink line.
 */
document.addEventListener('DOMContentLoaded', () => {
    const progressBarFill = document.querySelector('.progress-bar-fill');

    if (!progressBarFill) {
        console.warn('Progress bar element not found.');
        return;
    }

    const updateProgressBar = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

        if (scrollHeight > 0) {
            const progress = (scrollTop / scrollHeight) * 100;
            progressBarFill.style.width = `${progress}%`;
        }
    };

    window.addEventListener('scroll', updateProgressBar, { passive: true });

    // Initial call to set state
    updateProgressBar();
});
