/**
 * CiteTool.js
 * Manages the global article citation tool.
 */
document.addEventListener('DOMContentLoaded', () => {
    const citeBtn = document.getElementById('copy-citation-btn');
    if (!citeBtn) return;

    citeBtn.addEventListener('click', () => {
        const mla = citeBtn.dataset.mla;
        const chicago = citeBtn.dataset.chicago;
        const formattedCitation = `MLA: ${mla}\nChicago: ${chicago}`;

        navigator.clipboard.writeText(formattedCitation).then(() => {
            const originalText = citeBtn.innerText;
            citeBtn.innerText = '✓ Copied!';
            citeBtn.classList.add('success');

            setTimeout(() => {
                citeBtn.innerText = originalText;
                citeBtn.classList.remove('success');
            }, 2000);
        });
    });
});
