/**
 * CiteTool Vanilla JS Implementation
 * Handles both inline tooltips and the global "Copy Citation" button.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Global Citation Button
    const copyBtn = document.getElementById('copy-citation-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const mla = copyBtn.getAttribute('data-mla');
            const chicago = copyBtn.getAttribute('data-chicago');
            const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

            navigator.clipboard.writeText(citationText).then(() => {
                const originalText = copyBtn.innerText;
                copyBtn.innerText = '✓ Copied!';
                setTimeout(() => {
                    copyBtn.innerText = originalText;
                }, 2000);
            });
        });
    }

    // Inline Cite Tooltips
    const citeTooltips = document.querySelectorAll('.cite-tooltip-container');
    citeTooltips.forEach(container => {
        container.addEventListener('click', () => {
            const tooltipText = container.querySelector('.cite-tooltip-text');
            if (tooltipText) {
                const textToCopy = tooltipText.innerText;
                navigator.clipboard.writeText(textToCopy).then(() => {
                    const feedback = document.createElement('span');
                    feedback.className = 'cite-feedback';
                    feedback.innerText = ' (✓)';
                    feedback.style.color = 'var(--color-oxblood)';
                    feedback.style.fontSize = '0.7rem';

                    container.appendChild(feedback);
                    setTimeout(() => {
                        feedback.remove();
                    }, 2000);
                });
            }
        });
    });
});
