/**
 * Citation Tool Implementation
 * Provides Copy-to-Clipboard functionality for MLA and Chicago styles.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeButtons = document.querySelectorAll('#copy-citation-btn');

  citeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mla = btn.getAttribute('data-mla');
      const chicago = btn.getAttribute('data-chicago');

      const citationText = `MLA:\n${mla}\n\nChicago:\n${chicago}`;

      navigator.clipboard.writeText(citationText).then(() => {
        const originalText = btn.innerText;
        btn.innerText = '✓ Copied';
        setTimeout(() => {
          btn.innerText = originalText;
        }, 2000);
      });
    });
  });
});
