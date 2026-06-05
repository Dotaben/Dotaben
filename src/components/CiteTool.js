/**
 * CiteTool Vanilla JS Implementation
 * Handles the #copy-citation-btn and provides MLA/Chicago styles.
 */
document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copy-citation-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const mla = copyBtn.getAttribute('data-mla');
    const chicago = copyBtn.getAttribute('data-chicago');
    const fullCitation = `MLA: ${mla}\n\nChicago: ${chicago}`;

    navigator.clipboard.writeText(fullCitation).then(() => {
      const originalText = copyBtn.innerText;
      copyBtn.innerText = '✓ Copied!';
      setTimeout(() => {
        copyBtn.innerText = originalText;
      }, 2000);
    });
  });
});
