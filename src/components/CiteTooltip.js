/**
 * CiteTooltip Vanilla JS Implementation
 * Adds copy-to-clipboard functionality to cite tooltips.
 */
document.addEventListener('DOMContentLoaded', () => {
  const citeTooltips = document.querySelectorAll('.cite-tooltip-container');

  citeTooltips.forEach(container => {
    container.addEventListener('click', () => {
      const mla = container.getAttribute('data-mla');
      const chicago = container.getAttribute('data-chicago');
      let textToCopy = container.querySelector('.cite-tooltip-text').innerText;

      if (mla && chicago) {
        textToCopy = `MLA: ${mla}\nChicago: ${chicago}`;
      } else if (mla) {
        textToCopy = mla;
      } else if (chicago) {
        textToCopy = chicago;
      }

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

  const copyCitationBtn = document.getElementById('copy-citation-btn');
  if (copyCitationBtn) {
    copyCitationBtn.addEventListener('click', () => {
      const mla = copyCitationBtn.getAttribute('data-mla');
      const chicago = copyCitationBtn.getAttribute('data-chicago');
      const textToCopy = `MLA: ${mla}\n\nChicago: ${chicago}`;

      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = copyCitationBtn.innerText;
        copyCitationBtn.innerText = '✅ Copied!';
        setTimeout(() => {
          copyCitationBtn.innerText = originalText;
        }, 2000);
      });
    });
  }
});
