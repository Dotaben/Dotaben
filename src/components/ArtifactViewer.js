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
          // Toggle button text/icon if needed
          if (viewer.classList.contains('focus-mode-overlay')) {
             button.innerHTML = '✕';
          } else {
             button.innerHTML = '🔍';
          }
        } else if (action === 'Translate manuscript') {
          // Toggle side-by-side layout for all interlinear rows
          const interlinearRows = document.querySelectorAll('.interlinear-row');
          interlinearRows.forEach(row => {
            row.classList.toggle('side-by-side');
          });

          // Provide feedback
          const originalText = button.innerHTML;
          button.innerHTML = '✓';
          setTimeout(() => {
            button.innerHTML = originalText;
          }, 2000);
        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
            const originalText = button.innerHTML;
            button.innerHTML = '✓';
            setTimeout(() => {
              button.innerHTML = originalText;
            }, 2000);
          });
        }
      });
    });
  });
});
