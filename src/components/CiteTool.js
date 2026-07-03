/**
 * CiteTool.js
 * Manages citation copying for the Digital Scriptorium.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
        const mla = copyBtn.getAttribute('data-mla');
        const chicago = copyBtn.getAttribute('data-chicago');

        if (!mla || !chicago) return;

        const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '✓ Copied!';
            copyBtn.classList.add('success');

            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.classList.remove('success');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy citation: ', err);
        });
    });
});
