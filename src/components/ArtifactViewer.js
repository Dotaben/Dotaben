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
          // Provide visual feedback
          const originalHTML = button.innerHTML;
          button.innerHTML = '✓';
          setTimeout(() => { button.innerHTML = originalHTML; }, 2000);

        } else if (action === 'Translate manuscript') {
          // Toggle interlinear layout globally or locally?
          // Guidelines say: 'Translate manuscript' button toggles the '.side-by-side' class on all '.interlinear-row' elements
          const rows = document.querySelectorAll('.interlinear-row');
          rows.forEach(row => row.classList.toggle('side-by-side'));

          const originalHTML = button.innerHTML;
          button.innerHTML = '✓';
          setTimeout(() => { button.innerHTML = originalHTML; }, 2000);

        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
            const originalHTML = button.innerHTML;
            button.innerHTML = '✓';
            setTimeout(() => { button.innerHTML = originalHTML; }, 2000);
          });
        }
      });
    });
  });
});
