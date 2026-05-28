/**
 * CiteTool Vanilla JS Implementation
 * Manages the #copy-citation-btn to provide MLA and Chicago style citations.
 */
document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copy-citation-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const mla = copyBtn.getAttribute('data-mla');
    const chicago = copyBtn.getAttribute('data-chicago');

    if (!mla || !chicago) {
      console.error('Citation data missing');
      return;
    }

    const citationText = `MLA Style:\n${mla}\n\nChicago Style:\n${chicago}`;

    navigator.clipboard.writeText(citationText).then(() => {
      const originalText = copyBtn.innerText;
      copyBtn.innerText = '✓ Citations Copied';
      copyBtn.style.backgroundColor = 'var(--color-oxblood)';
      copyBtn.style.color = 'white';

      setTimeout(() => {
        copyBtn.innerText = originalText;
        copyBtn.style.backgroundColor = '';
        copyBtn.style.color = '';
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy citations: ', err);
    });
  });
});
