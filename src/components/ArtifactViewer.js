/**
 * ArtifactViewer.js
 * Manages artifact interactions: Focus Mode, Translation, and Citations.
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.artifact-viewer');

  viewers.forEach(viewer => {
    const controls = viewer.querySelectorAll('.artifact-button');
    let feedbackTimeout;

    controls.forEach(button => {
      button.addEventListener('click', () => {
        const action = button.getAttribute('aria-label');

        if (action === 'Toggle Focus Mode') {
          viewer.classList.toggle('focus-mode-overlay');
        }

        else if (action === 'Translate manuscript') {
          document.querySelectorAll('.interlinear-row').forEach(row => {
            row.classList.toggle('side-by-side');
          });
          provideFeedback(button, '✓');
        }

        else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
            provideFeedback(button, '✓');
          });
        }
      });
    });

    function provideFeedback(button, icon) {
      if (feedbackTimeout) clearTimeout(feedbackTimeout);
      const originalHTML = button.innerHTML;
      button.innerHTML = icon;
      feedbackTimeout = setTimeout(() => {
        button.innerHTML = originalHTML;
      }, 2000);
    }
  });
});
