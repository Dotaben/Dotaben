/**
 * CiteTool.js
 * Manages the main article citation button.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeBtn = document.getElementById('copy-citation-btn');
  if (!citeBtn) return;

  citeBtn.addEventListener('click', () => {
    const mla = citeBtn.dataset.mla || '';
    const chicago = citeBtn.dataset.chicago || '';
    const textToCopy = `MLA: ${mla}\n\nChicago: ${chicago}`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalText = citeBtn.innerText;
      citeBtn.innerText = '✓ Copied!';
      setTimeout(() => {
        citeBtn.innerText = originalText;
      }, 2000);
    });
  });
});
