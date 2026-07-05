/**
 * ArtifactViewer Vanilla JS Implementation
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.artifact-viewer');

  viewers.forEach(viewer => {
    const controls = viewer.querySelectorAll('.artifact-button');
    let feedbackTimeout;

    controls.forEach(button => {
      button.addEventListener('click', () => {
        const action = button.getAttribute('aria-label');
        const originalContent = button.innerHTML;

        if (action === 'Toggle Focus Mode') {
          viewer.classList.toggle('focus-mode-overlay');
        } else if (action === 'Translate manuscript') {
          // Toggle side-by-side layout for all interlinear rows
          document.querySelectorAll('.interlinear-row').forEach(row => {
            row.classList.toggle('side-by-side');
          });
        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation);

          // Visual feedback management
          if (feedbackTimeout) clearTimeout(feedbackTimeout);
          button.innerHTML = '✓';
          feedbackTimeout = setTimeout(() => {
            button.innerHTML = originalContent;
          }, 2000);
        }
      });
    });
  });
});
