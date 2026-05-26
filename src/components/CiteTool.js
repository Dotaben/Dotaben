/**
 * CiteTool Vanilla JS Implementation
 * Handles the dedicated citation button with MLA/Chicago styles.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeButton = document.getElementById('copy-citation-btn');
  if (!citeButton) return;

  citeButton.addEventListener('click', () => {
    const mla = citeButton.getAttribute('data-mla');
    const chicago = citeButton.getAttribute('data-chicago');

    const citationText = `MLA: ${mla}\n\nChicago: ${chicago}`;

    navigator.clipboard.writeText(citationText).then(() => {
      const originalText = citeButton.innerHTML;
      citeButton.innerHTML = '✓ Citation Copied';
      citeButton.style.backgroundColor = 'var(--color-inked-charcoal)';
      citeButton.style.color = 'white';

      setTimeout(() => {
        citeButton.innerHTML = originalText;
        citeButton.style.backgroundColor = '';
        citeButton.style.color = '';
      }, 2000);
    });
  });
});
