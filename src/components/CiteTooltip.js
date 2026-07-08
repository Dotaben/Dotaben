/**
 * CiteTooltip Vanilla JS Implementation
 * Adds copy-to-clipboard functionality to cite tooltips.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeTooltips = document.querySelectorAll('.cite-tooltip-container');

  citeTooltips.forEach(container => {
    container.addEventListener('click', () => {
      const textToCopy = container.querySelector('.cite-tooltip-text').innerText;
      const mla = container.dataset.mla || textToCopy;
      const chicago = container.dataset.chicago || textToCopy;

      const formattedCitation = `MLA: ${mla}\n\nChicago: ${chicago}`;

      navigator.clipboard.writeText(formattedCitation).then(() => {
        const feedback = document.createElement('span');
        feedback.className = 'cite-feedback';
        feedback.innerText = ' ✓ Copied!';
        feedback.style.color = '#28a745';
        feedback.style.fontSize = '0.8rem';
        feedback.style.marginLeft = '0.5rem';

        container.appendChild(feedback);
        setTimeout(() => {
          feedback.remove();
        }, 2000);
      });
    });
  });
});
