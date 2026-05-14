/**
 * CiteTooltip Vanilla JS Implementation
 * Adds copy-to-clipboard functionality to cite tooltips.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeTooltips = document.querySelectorAll('.cite-tooltip-container');

  citeTooltips.forEach(container => {
    container.addEventListener('click', () => {
      const textToCopy = container.querySelector('.cite-tooltip-text').innerText;
      navigator.clipboard.writeText(textToCopy).then(() => {
        // Optional: Provide visual feedback
        const originalText = container.innerHTML;
        const feedback = document.createElement('span');
        feedback.className = 'cite-feedback';
        feedback.innerText = ' (Copied!)';
        feedback.style.color = 'var(--color-oxblood)';
        feedback.style.fontSize = '0.7rem';

        container.appendChild(feedback);
        setTimeout(() => {
          feedback.remove();
        }, 2000);
      });
    });
  });
});
