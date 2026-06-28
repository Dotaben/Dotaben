/**
 * ArtifactViewer Vanilla JS Implementation
 * Initializes controls for any artifact viewer on the page.
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.artifact-viewer');

  viewers.forEach(viewer => {
    const controls = viewer.querySelectorAll('.artifact-button');
    const artifactElement = viewer.querySelector('img') || viewer.querySelector('.artifact-placeholder') || viewer.firstElementChild;

    controls.forEach(button => {
      button.addEventListener('click', () => {
        const action = button.getAttribute('aria-label');

        if (action === 'Toggle Focus Mode') {
          viewer.classList.toggle('focus-mode-overlay');
        } else if (action === 'Translate manuscript') {
          const rows = document.querySelectorAll('.interlinear-row');
          rows.forEach(row => row.classList.toggle('side-by-side'));

          // Provide visual feedback
          const originalText = button.innerHTML;
          button.innerHTML = '✓';
          setTimeout(() => {
            button.innerHTML = originalText;
          }, 2000);
        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
            // Visual checkmark feedback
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
