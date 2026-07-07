/**
 * CiteTool Vanilla JS Implementation
 * Handles copying citations in MLA and Chicago styles.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyCitationBtn = document.getElementById('copy-citation-btn');
    if (!copyCitationBtn) return;

    copyCitationBtn.addEventListener('click', () => {
        const mla = copyCitationBtn.getAttribute('data-mla');
        const chicago = copyCitationBtn.getAttribute('data-chicago');

        const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = copyCitationBtn.innerHTML;
            copyCitationBtn.innerHTML = '✓ Copied!';
            copyCitationBtn.classList.add('success');

            setTimeout(() => {
                copyCitationBtn.innerHTML = originalText;
                copyCitationBtn.classList.remove('success');
            }, 2000);
        });
    });
});
