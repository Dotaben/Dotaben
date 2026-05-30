/**
 * CiteTool Vanilla JS Implementation
 * Manages the #copy-citation-btn to retrieve and copy bibliography data.
 * Provides visual feedback upon successful copy.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
        const mla = copyBtn.getAttribute('data-mla');
        const chicago = copyBtn.getAttribute('data-chicago');

        const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = copyBtn.innerText;
            copyBtn.innerText = '✓ Copied!';
            copyBtn.style.backgroundColor = 'var(--color-oxblood)';
            copyBtn.style.color = 'white';

            setTimeout(() => {
                copyBtn.innerText = originalText;
                copyBtn.style.backgroundColor = '';
                copyBtn.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy citation: ', err);
            alert('Failed to copy citation.');
        });
    });
});
