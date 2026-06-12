/**
 * CiteTool Vanilla JS Implementation
 * Handles the #copy-citation-btn and provides MLA/Chicago bibliographical citations.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
        const mla = copyBtn.getAttribute('data-mla');
        const chicago = copyBtn.getAttribute('data-chicago');

        const citationText = `MLA: ${mla}\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = copyBtn.innerText;
            copyBtn.innerText = '✓ Copied!';
            setTimeout(() => {
                copyBtn.innerText = originalText;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
        });
    });
});
