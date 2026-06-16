/**
 * ArtifactViewer Vanilla JS Implementation
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.artifact-viewer');

  viewers.forEach(viewer => {
    const controls = viewer.querySelectorAll('.artifact-button');

    controls.forEach(button => {
      button.addEventListener('click', () => {
        const action = button.getAttribute('aria-label');

        // Visual feedback
        button.classList.add('active');
        const originalContent = button.innerHTML;
        button.innerHTML = '✓';
        setTimeout(() => {
          button.classList.remove('active');
          button.innerHTML = originalContent;
        }, 2000);

        if (action === 'Toggle Focus Mode') {
          viewer.classList.toggle('focus-mode-overlay');
        } else if (action === 'Translate manuscript') {
          const interlinearRows = document.querySelectorAll('.interlinear-row');
          interlinearRows.forEach(row => {
            row.classList.toggle('side-by-side');
          });
        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation);
        }
      });
    });
  });
});
