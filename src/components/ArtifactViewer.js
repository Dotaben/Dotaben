/**
 * ArtifactViewer.js
 * Initializes controls for any artifact viewer on the page.
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.artifact-viewer');

  viewers.forEach(viewer => {
    const controls = viewer.querySelectorAll('.artifact-button');
    const artifactElement = viewer.querySelector('img') || viewer.querySelector('.artifact-placeholder') || viewer.firstElementChild;

    controls.forEach(button => {
      let feedbackTimeout = null;
      const originalContent = button.innerHTML;

      button.addEventListener('click', () => {
        const action = button.getAttribute('aria-label');

        if (action === 'Toggle Focus Mode') {
          viewer.classList.toggle('focus-mode-overlay');
        } else if (action === 'Translate manuscript') {
          const interlinearRows = document.querySelectorAll('.interlinear-row');
          interlinearRows.forEach(row => row.classList.toggle('side-by-side'));
        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation);
        }

        // Provide visual feedback (✓)
        if (feedbackTimeout) clearTimeout(feedbackTimeout);
        button.innerHTML = '✓';
        feedbackTimeout = setTimeout(() => {
          button.innerHTML = originalContent;
          feedbackTimeout = null;
        }, 2000);
      });
    });
  });
});
