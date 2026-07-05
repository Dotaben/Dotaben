/**
 * CiteTool Vanilla JS Implementation
 * Handles the main article citation button.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');
    if (!copyBtn) return;

    let feedbackTimeout;

    copyBtn.addEventListener('click', () => {
        const mla = copyBtn.getAttribute('data-mla');
        const chicago = copyBtn.getAttribute('data-chicago');

        const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            if (feedbackTimeout) clearTimeout(feedbackTimeout);

            const originalText = copyBtn.innerText;
            copyBtn.innerText = '✓ Copied!';

            feedbackTimeout = setTimeout(() => {
                copyBtn.innerText = originalText;
            }, 2000);
        });
    });
});
