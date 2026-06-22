/**
 * CiteTool.js
 * Manages the main "Copy Citation" button and provides MLA/Chicago formats.
 */
document.addEventListener('DOMContentLoaded', () => {
    const citeBtn = document.getElementById('copy-citation-btn');
    if (!citeBtn) return;

    citeBtn.addEventListener('click', () => {
        const mla = citeBtn.getAttribute('data-mla');
        const chicago = citeBtn.getAttribute('data-chicago');

        const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = citeBtn.innerText;
            citeBtn.innerText = '✓ Copied!';
            citeBtn.style.backgroundColor = 'var(--color-oxblood)';
            citeBtn.style.color = 'white';

            setTimeout(() => {
                citeBtn.innerText = originalText;
                citeBtn.style.backgroundColor = '';
                citeBtn.style.color = '';
            }, 2000);
        });
    });
});
