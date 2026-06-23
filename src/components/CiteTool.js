/**
 * CiteTool Vanilla JS Implementation
 * Manages the global 'Copy Citation' button.
 * Formats citations based on data attributes.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
        const mla = copyBtn.getAttribute('data-mla');
        const chicago = copyBtn.getAttribute('data-chicago');

        if (!mla || !chicago) {
            console.error('Citation data missing on button.');
            return;
        }

        const citationText = `MLA Style:\n${mla}\n\nChicago Style:\n${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '✓ Copied!';
            copyBtn.classList.add('copied');

            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy citation: ', err);
            alert('Could not copy citation to clipboard.');
        });
    });
});
