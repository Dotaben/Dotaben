/**
 * CiteTool Vanilla JS Implementation
 * Handles bibliography copying for MLA and Chicago styles.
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
            setTimeout(() => {
                citeBtn.innerText = originalText;
            }, 2000);
        });
    });
});
