/**
 * CiteTool Vanilla JS Implementation
 * Manages the copy-citation button and bibliography retrieval.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', () => {
        const mla = copyBtn.getAttribute('data-mla');
        const chicago = copyBtn.getAttribute('data-chicago');

        const citationText = `MLA Style:\n${mla}\n\nChicago Style:\n${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = copyBtn.innerText;
            copyBtn.innerText = 'Copied!';
            copyBtn.style.backgroundColor = 'var(--color-inked-charcoal)';

            setTimeout(() => {
                copyBtn.innerText = originalText;
                copyBtn.style.backgroundColor = '';
            }, 2000);
        });
    });
});
