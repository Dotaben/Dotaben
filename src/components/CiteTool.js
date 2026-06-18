/**
 * CiteTool Vanilla JS Implementation
 * Handles the #copy-citation-btn logic for MLA/Chicago citations.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeBtn = document.getElementById('copy-citation-btn');
  if (!citeBtn) return;

  citeBtn.addEventListener('click', () => {
    const mla = citeBtn.dataset.mla;
    const chicago = citeBtn.dataset.chicago;

    const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

    navigator.clipboard.writeText(citationText).then(() => {
      const originalText = citeBtn.innerText;
      citeBtn.innerText = '✓ Copied!';
      setTimeout(() => {
        citeBtn.innerText = originalText;
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  });
});
