/**
 * CiteTool Component
 * Handles copying MLA and Chicago style citations.
 */
document.addEventListener('DOMContentLoaded', () => {
    const citeBtn = document.getElementById('copy-citation-btn');
    if (!citeBtn) return;

    citeBtn.addEventListener('click', () => {
        const mla = citeBtn.getAttribute('data-mla');
        const chicago = citeBtn.getAttribute('data-chicago');

        const citationText = `MLA Style:\n${mla}\n\nChicago Style:\n${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = citeBtn.innerText;
            citeBtn.innerText = '✓ Copied!';
            citeBtn.classList.add('success');

            setTimeout(() => {
                citeBtn.innerText = originalText;
                citeBtn.classList.remove('success');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy citation: ', err);
            alert('Could not copy citation. Please copy it manually from the bottom of the page.');
        });
    });
});
