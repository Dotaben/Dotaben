/**
 * Citation Tool Implementation
 * Handles copying bibliographical references to the clipboard.
 */
document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copy-citation-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const mla = copyBtn.getAttribute('data-mla');
      const chicago = copyBtn.getAttribute('data-chicago');

      const citationText = `MLA:\n${mla}\n\nChicago:\n${chicago}`;

      navigator.clipboard.writeText(citationText).then(() => {
        alert('Citations (MLA & Chicago) copied to clipboard!');
      }).catch(err => {
        console.error('Failed to copy citations: ', err);
      });
    });
  }
});
