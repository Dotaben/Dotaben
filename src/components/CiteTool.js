/**
 * CiteTool.js
 * Manages the main citation button and formats MLA/Chicago styles.
 */
document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copy-citation-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const mla = copyBtn.getAttribute('data-mla');
    const chicago = copyBtn.getAttribute('data-chicago');

    if (mla && chicago) {
      const formattedCitation = `MLA: ${mla}\n\nChicago: ${chicago}`;
      navigator.clipboard.writeText(formattedCitation).then(() => {
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '✓ Copied!';
        setTimeout(() => {
          copyBtn.innerHTML = originalText;
        }, 2000);
      });
    }
  });
});
