/**
 * CiteTool.js
 * Manages the "Copy Citation" button and provides visual feedback.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const mla = copyBtn.getAttribute('data-mla');
            const chicago = copyBtn.getAttribute('data-chicago');
            const fullCitation = `MLA: ${mla}\n\nChicago: ${chicago}`;

            navigator.clipboard.writeText(fullCitation).then(() => {
                const originalText = copyBtn.innerText;
                copyBtn.innerText = '✓ Copied!';
                copyBtn.style.backgroundColor = 'var(--color-oxblood)';
                copyBtn.style.color = 'white';

                setTimeout(() => {
                    copyBtn.innerText = originalText;
                    copyBtn.style.backgroundColor = '';
                    copyBtn.style.color = '';
                }, 2000);
            });
        });
    }
});
