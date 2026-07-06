/**
 * CiteTool.js
 * Manages citation tooltips and the global copy-citation button.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Inline Tooltips
  const citeTooltips = document.querySelectorAll('.cite-tooltip-container');
  citeTooltips.forEach(container => {
    container.addEventListener('click', () => {
      const textToCopy = container.querySelector('.cite-tooltip-text').innerText;
      copyToClipboard(textToCopy, container);
    });
  });

  // 2. Global Citation Button
  const globalCiteBtn = document.getElementById('copy-citation-btn');
  if (globalCiteBtn) {
    globalCiteBtn.addEventListener('click', () => {
      const mla = globalCiteBtn.dataset.mla || '';
      const chicago = globalCiteBtn.dataset.chicago || '';
      const combined = `MLA: ${mla}\n\nChicago: ${chicago}`;
      copyToClipboard(combined, globalCiteBtn);
    });
  }

  /**
   * Helper to copy text and provide visual feedback
   */
  function copyToClipboard(text, element) {
    navigator.clipboard.writeText(text).then(() => {
      const originalText = element.innerText;
      const isButton = element.tagName === 'BUTTON';

      if (isButton) {
        element.innerText = '✓ Copied!';
        setTimeout(() => {
          element.innerText = originalText;
        }, 2000);
      } else {
        const feedback = document.createElement('span');
        feedback.className = 'cite-feedback';
        feedback.innerText = ' (✓)';
        feedback.style.color = 'var(--accent-primary)';
        element.appendChild(feedback);
        setTimeout(() => {
          feedback.remove();
        }, 2000);
      }
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  }
});
