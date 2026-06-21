/**
 * CiteTool Vanilla JS Implementation
 * Manages the #copy-citation-btn and provides bibliographical feedback.
 */
document.addEventListener('DOMContentLoaded', () => {
    const citationBtn = document.getElementById('copy-citation-btn');
    if (!citationBtn) return;

    citationBtn.addEventListener('click', () => {
        const mla = citationBtn.getAttribute('data-mla');
        const chicago = citationBtn.getAttribute('data-chicago');
        const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

        navigator.clipboard.writeText(citationText).then(() => {
            const originalText = citationBtn.innerText;
            citationBtn.innerText = '✓ Copied!';
            citationBtn.style.backgroundColor = 'var(--color-oxblood)';
            citationBtn.style.color = 'white';

            setTimeout(() => {
                citationBtn.innerText = originalText;
                citationBtn.style.backgroundColor = '';
                citationBtn.style.color = '';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy citation: ', err);
            alert('Could not copy citation. Please select and copy manually.');
        });
    });
});
