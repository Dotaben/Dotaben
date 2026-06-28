/**
 * CiteTool.js - Digital Scriptorium
 * Manages article citation copying and visual feedback.
 */
document.addEventListener('DOMContentLoaded', () => {
    const citeBtn = document.getElementById('copy-citation-btn');
    if (!citeBtn) return;

    citeBtn.addEventListener('click', () => {
        const mla = citeBtn.getAttribute('data-mla');
        const chicago = citeBtn.getAttribute('data-chicago');

        const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = citeBtn.innerHTML;
            citeBtn.innerHTML = '✓ Copied!';
            citeBtn.classList.add('copied');

            setTimeout(() => {
                citeBtn.innerHTML = originalText;
                citeBtn.classList.remove('copied');
            }, 2000);
        });
    });
});
