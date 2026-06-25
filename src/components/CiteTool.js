/**
 * CiteTool Component
 * Provides bibliography copying functionality for MLA and Chicago styles.
 */
document.addEventListener('DOMContentLoaded', () => {
    const citationBtn = document.getElementById('copy-citation-btn');
    if (!citationBtn) return;

    citationBtn.addEventListener('click', () => {
        const mla = citationBtn.getAttribute('data-mla');
        const chicago = citationBtn.getAttribute('data-chicago');

        const citationText = `MLA Style:\n${mla}\n\nChicago Style:\n${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = citationBtn.innerText;
            citationBtn.innerText = '✓ Copied!';
            citationBtn.classList.add('copied');

            setTimeout(() => {
                citationBtn.innerText = originalText;
                citationBtn.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy citation: ', err);
        });
    });
});
