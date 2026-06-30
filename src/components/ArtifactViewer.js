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
          if (viewer.classList.contains('focus-mode-overlay')) {
             // Visual feedback on button
             button.innerText = '✕';
          } else {
             button.innerText = '🔍';
          }
        } else if (action === 'Translate manuscript') {
          // Toggle interlinear side-by-side mode on all interlinear rows
          const rows = document.querySelectorAll('.interlinear-row');
          rows.forEach(row => row.classList.toggle('side-by-side'));

          // Visual feedback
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
