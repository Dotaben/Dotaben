/**
 * CiteTool Vanilla JS Implementation
 * Manages the global copy-citation button and bibliographical references.
 */
document.addEventListener('DOMContentLoaded', () => {
    const citeBtn = document.getElementById('copy-citation-btn');
    if (!citeBtn) return;

    citeBtn.addEventListener('click', () => {
        const mla = citeBtn.getAttribute('data-mla');
        const chicago = citeBtn.getAttribute('data-chicago');

        // Defaulting to MLA for general copy, or we could provide a choice.
        // For this implementation, we copy both or a combined format as requested by design.
        const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = citeBtn.innerText;
            citeBtn.innerText = '✓ Copied!';
            citeBtn.classList.add('success');

            setTimeout(() => {
                citeBtn.innerText = originalText;
                citeBtn.classList.remove('success');
            }, 2000);
        });
    });
});
