/**
 * ArtifactViewer Vanilla JS Implementation
 * Initializes controls for any artifact viewer on the page.
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.artifact-viewer');

  viewers.forEach(viewer => {
    const controls = viewer.querySelectorAll('.artifact-button');

    controls.forEach(button => {
      button.addEventListener('click', () => {
        const action = button.getAttribute('aria-label');

        if (action === 'Toggle Focus Mode') {
          viewer.classList.toggle('focus-mode-overlay');

          // Provide visual feedback for button if needed
          const icon = viewer.classList.contains('focus-mode-overlay') ? '✕' : '🔍';
          button.innerText = icon;

        } else if (action === 'Translate manuscript') {
          // Toggle interlinear layouts across the article
          const rows = document.querySelectorAll('.interlinear-row');
          rows.forEach(row => {
            row.classList.toggle('side-by-side');
          });

          // Brief visual feedback
          const originalText = button.innerText;
          button.innerText = '✓';
          setTimeout(() => {
            button.innerText = originalText;
          }, 2000);

        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
              const originalText = button.innerText;
              button.innerText = '✓';
              setTimeout(() => {
                button.innerText = originalText;
              }, 2000);
          });
        }
      });
    });
  });
});
