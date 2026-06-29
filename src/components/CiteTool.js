/**
 * CiteTool Vanilla JS Implementation
 * Handles both inline tooltips and dedicated citation buttons.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Inline Cite Tooltips
  const citeTooltips = document.querySelectorAll('.cite-tooltip-container');
  citeTooltips.forEach(container => {
    container.addEventListener('click', () => {
      const textToCopy = container.querySelector('.cite-tooltip-text').innerText;
      copyToClipboard(textToCopy, container);
    });
  });

  // 2. Global/Section Citation Buttons
  const citeButtons = document.querySelectorAll('#copy-citation-btn, .copy-citation-btn');
  citeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mla = btn.getAttribute('data-mla');
      const chicago = btn.getAttribute('data-chicago');
      const textToCopy = `MLA: ${mla}\n\nChicago: ${chicago}`;
      copyToClipboard(textToCopy, btn);
    });
  });

  function copyToClipboard(text, element) {
    navigator.clipboard.writeText(text).then(() => {
      const originalContent = element.innerHTML;
      const isButton = element.tagName === 'BUTTON';

      if (isButton) {
        element.innerHTML = '✓ Copied!';
        element.style.backgroundColor = '#2e7d32';
        element.style.color = 'white';
      } else {
        const feedback = document.createElement('span');
        feedback.className = 'cite-feedback';
        feedback.innerText = ' (✓)';
        feedback.style.color = 'var(--color-oxblood)';
        element.appendChild(feedback);
      }

      setTimeout(() => {
        if (isButton) {
          element.innerHTML = originalContent;
          element.style.backgroundColor = '';
          element.style.color = '';
        } else {
          const feedback = element.querySelector('.cite-feedback');
          if (feedback) feedback.remove();
        }
      }, 2000);
    });
  }
});
