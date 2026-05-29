/**
 * CiteTool Vanilla JS Implementation
 * Handles bibliographical citations (MLA/Chicago) and provides visual feedback.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
        const mla = copyBtn.getAttribute('data-mla');
        const chicago = copyBtn.getAttribute('data-chicago');

        const citationText = `MLA: ${mla}\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = '✓ Copied!';
            copyBtn.style.backgroundColor = '#28a745'; // Success green temporarily

            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.style.backgroundColor = '';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
        });
    });
});
