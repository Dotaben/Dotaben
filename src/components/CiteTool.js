/**
 * CiteTool Vanilla JS Implementation
 * Handles bibliography generation and copying for both MLA and Chicago styles.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeButton = document.getElementById('copy-citation-btn');
  if (!citeButton) return;

  citeButton.addEventListener('click', () => {
    const mla = citeButton.getAttribute('data-mla') || 'MLA Citation not found.';
    const chicago = citeButton.getAttribute('data-chicago') || 'Chicago Citation not found.';

    const fullCitation = `MLA:\n${mla}\n\nChicago:\n${chicago}`;

    navigator.clipboard.writeText(fullCitation).then(() => {
      const originalText = citeButton.innerText;
      citeButton.innerText = '✓ Copied!';
      setTimeout(() => {
        citeButton.innerText = originalText;
      }, 2000);
    });
  });
});
