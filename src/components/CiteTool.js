/**
 * CiteTool Vanilla JS Implementation
 * Handles page-level citation copying with visual feedback.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeBtn = document.getElementById('copy-citation-btn');
  if (!citeBtn) return;

  citeBtn.addEventListener('click', () => {
    const mla = citeBtn.dataset.mla;
    const chicago = citeBtn.dataset.chicago;
    const citationText = `MLA: ${mla}\nChicago: ${chicago}`;

    navigator.clipboard.writeText(citationText).then(() => {
      const originalText = citeBtn.innerText;
      citeBtn.innerText = '✓ Copied!';
      citeBtn.style.backgroundColor = '#28a745'; // Green feedback

      setTimeout(() => {
        citeBtn.innerText = originalText;
        citeBtn.style.backgroundColor = '';
      }, 2000);
    });
  });
});
