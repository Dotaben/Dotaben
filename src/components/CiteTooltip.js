/**
 * CiteTooltip Vanilla JS Implementation
 * Adds copy-to-clipboard functionality to cite tooltips with MLA and Chicago styles.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeTooltips = document.querySelectorAll('.cite-tooltip-container');

  citeTooltips.forEach(container => {
    container.addEventListener('click', (e) => {
      e.stopPropagation();

      const citationText = container.querySelector('.cite-tooltip-text').innerText;

      // Simple logic to "generate" MLA and Chicago if not already formatted
      // For this prototype, we'll assume the text might contain both or just one
      // and we provide a way to copy the whole thing or a choice.
      // Given the requirements, we'll provide a formatted string with both.

      const mla = container.dataset.mla || 'Sharp, Granville. Remarks on the Uses of the Definitive Article in the Greek Text of the New Testament. 1798.';
      const chicago = container.dataset.chicago || 'Sharp, Granville. 1798. Remarks on the Uses of the Definitive Article in the Greek Text of the New Testament. London: Vernor and Hood.';

      const fullCitation = `MLA: ${mla}\n\nChicago: ${chicago}`;

      navigator.clipboard.writeText(fullCitation).then(() => {
        // Visual feedback
        const feedback = document.createElement('span');
        feedback.className = 'cite-feedback';
        feedback.innerText = ' (Citations Copied!)';
        feedback.style.color = 'var(--color-oxblood)';
        feedback.style.fontSize = '0.7rem';
        feedback.style.position = 'absolute';
        feedback.style.top = '-20px';
        feedback.style.left = '0';
        feedback.style.whiteSpace = 'nowrap';

        container.appendChild(feedback);
        setTimeout(() => {
          feedback.remove();
        }, 2000);
      });
    });
  });
});
