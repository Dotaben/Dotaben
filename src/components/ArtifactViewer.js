/**
 * ArtifactViewer Vanilla JS Implementation
 * Initializes controls for any artifact viewer on the page.
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.artifact-viewer');

  viewers.forEach(viewer => {
    const controls = viewer.querySelectorAll('.artifact-button');

    controls.forEach(button => {
      let timeoutId = null;

      button.addEventListener('click', () => {
        const action = button.getAttribute('aria-label');

        if (action === 'Toggle Focus Mode') {
          viewer.classList.toggle('focus-mode-overlay');
        }

        else if (action === 'Translate manuscript') {
          const interlinearRows = document.querySelectorAll('.interlinear-row');
          interlinearRows.forEach(row => {
            row.classList.toggle('side-by-side');
          });

          // Provide visual feedback
          const originalContent = button.innerHTML;
          button.innerHTML = '✓';
          if (timeoutId) clearTimeout(timeoutId);
          timeoutId = setTimeout(() => {
            button.innerHTML = originalContent;
          }, 2000);
        }

        else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
            const originalContent = button.innerHTML;
            button.innerHTML = '✓';
            if (timeoutId) clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
              button.innerHTML = originalContent;
            }, 2000);
          });
        }
      });
    });
  });
});
