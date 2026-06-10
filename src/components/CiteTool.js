/**
 * CiteTool Vanilla JS Implementation
 * Handles article-level citation copying.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
        const mla = copyBtn.getAttribute('data-mla');
        const chicago = copyBtn.getAttribute('data-chicago');
        const citation = `MLA: ${mla}\n\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citation).then(() => {
            copyBtn.classList.add('copied');
            setTimeout(() => {
                copyBtn.classList.remove('copied');
            }, 2000);
        });
    });
});
