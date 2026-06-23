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
        const originalHTML = button.innerHTML;

        // Visual feedback
        button.innerHTML = '✓';
        button.classList.add('feedback');
        setTimeout(() => {
          button.innerHTML = originalHTML;
          button.classList.remove('feedback');
        }, 2000);

        if (action === 'Toggle Focus Mode') {
          viewer.classList.toggle('focus-mode-overlay');
        } else if (action === 'Translate manuscript') {
          // Toggle interlinear layouts across the article
          const rows = document.querySelectorAll('.interlinear-row');
          rows.forEach(row => row.classList.toggle('side-by-side'));
        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
             console.log('Citation copied to clipboard');
          });
        }
      });
    });
  });
});
