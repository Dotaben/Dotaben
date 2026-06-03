/**
 * CiteTool Vanilla JS Implementation
 * Manages citation copying and provides visual feedback.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeBtn = document.getElementById('copy-citation-btn');
  if (!citeBtn) return;

  citeBtn.addEventListener('click', () => {
    const mla = citeBtn.getAttribute('data-mla');
    const chicago = citeBtn.getAttribute('data-chicago');

    // Default to MLA for simple copy, or we could provide a choice.
    // For this implementation, we'll copy both in a clean format.
    const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

    navigator.clipboard.writeText(citationText).then(() => {
      const originalText = citeBtn.innerText;
      citeBtn.innerText = '✓ Copied!';
      citeBtn.disabled = true;

      console.log('Citation copied to clipboard');

      setTimeout(() => {
        citeBtn.innerText = originalText;
        citeBtn.disabled = false;
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  });
});
