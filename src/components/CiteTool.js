/**
 * CiteTool Vanilla JS Implementation
 * Handles copying citations in multiple styles.
 */
document.addEventListener('DOMContentLoaded', () => {
    const citeBtn = document.getElementById('copy-citation-btn');
    if (!citeBtn) return;

    citeBtn.addEventListener('click', () => {
        const mla = citeBtn.getAttribute('data-mla');
        const chicago = citeBtn.getAttribute('data-chicago');

        const citationText = `MLA:\n${mla}\n\nChicago:\n${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = citeBtn.innerHTML;
            citeBtn.innerHTML = '✓ Copied!';
            setTimeout(() => {
                citeBtn.innerHTML = originalText;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy citation: ', err);
            alert('Failed to copy citation. Please copy manually from the page source.');
        });
    });
});
