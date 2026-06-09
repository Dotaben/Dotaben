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
          // Feedback for button
          const originalContent = button.innerHTML;
          button.innerHTML = '✓';
          setTimeout(() => { button.innerHTML = originalContent; }, 2000);

        } else if (action === 'Translate manuscript') {
          // Toggle side-by-side layout for all interlinear rows in the document
          const interlinearRows = document.querySelectorAll('.interlinear-row');
          interlinearRows.forEach(row => {
            row.classList.toggle('side-by-side');
          });

          // Feedback for button
          const originalContent = button.innerHTML;
          button.innerHTML = '✓';
          setTimeout(() => { button.innerHTML = originalContent; }, 2000);

        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
            // Feedback for button
            const originalContent = button.innerHTML;
            button.innerHTML = '✓';
            setTimeout(() => { button.innerHTML = originalContent; }, 2000);
          });
        }
      });
    });
  });
});
