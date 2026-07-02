/**
 * CiteTooltip.js
 * Adds copy-to-clipboard functionality to cite tooltips.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeTooltips = document.querySelectorAll('.cite-tooltip-container');

  citeTooltips.forEach(container => {
    container.addEventListener('click', () => {
      const textToCopy = container.querySelector('.cite-tooltip-text').innerText;
      navigator.clipboard.writeText(textToCopy).then(() => {
        // Provide visual feedback
        const feedback = document.createElement('span');
        feedback.className = 'cite-feedback';
        feedback.innerText = ' ✓';
        feedback.style.color = 'var(--accent-rubric)';
        feedback.style.fontSize = '0.8rem';
        feedback.style.marginLeft = '5px';

        container.appendChild(feedback);
        setTimeout(() => {
          feedback.remove();
        }, 2000);
      });
    });
  });
});
