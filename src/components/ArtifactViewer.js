/**
 * ArtifactViewer.js
 * Initializes controls for any artifact viewer on the page.
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.artifact-viewer');

  viewers.forEach(viewer => {
    const controls = viewer.querySelectorAll('.artifact-button');
    let activeTimeout = null;

    controls.forEach(button => {
      button.addEventListener('click', () => {
        const action = button.getAttribute('aria-label');

        if (action === 'Toggle Focus Mode') {
          viewer.classList.toggle('focus-mode-overlay');
          // Move controls inside/outside overlay if needed, but here we just toggle class
        } else if (action === 'Translate manuscript') {
          const interlinearRows = document.querySelectorAll('.interlinear-row');
          interlinearRows.forEach(row => {
            row.classList.toggle('side-by-side');
          });
        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
            const originalContent = button.innerHTML;
            button.innerHTML = '✓';

            if (activeTimeout) clearTimeout(activeTimeout);
            activeTimeout = setTimeout(() => {
              button.innerHTML = originalContent;
            }, 2000);
          });
        }
      });
    });
  });
});
