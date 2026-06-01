/**
 * CiteTool Vanilla JS Implementation
 * Handles the #copy-citation-btn to provide MLA and Chicago style citations.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeBtn = document.getElementById('copy-citation-btn');
  if (!citeBtn) return;

  citeBtn.addEventListener('click', () => {
    const mla = citeBtn.getAttribute('data-mla');
    const chicago = citeBtn.getAttribute('data-chicago');

    const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

    navigator.clipboard.writeText(citationText).then(() => {
      const originalText = citeBtn.innerText;
      citeBtn.innerText = '✓ Copied!';
      citeBtn.style.backgroundColor = 'var(--color-oxblood)';
      citeBtn.style.color = 'white';

      setTimeout(() => {
        citeBtn.innerText = originalText;
        citeBtn.style.backgroundColor = '';
        citeBtn.style.color = '';
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy citation: ', err);
    });
  });
});
