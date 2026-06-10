/**
 * ArtifactViewer Vanilla JS Implementation
 * Initializes controls for any artifact viewer on the page.
 */
document.addEventListener('DOMContentLoaded', () => {
  const viewers = document.querySelectorAll('.artifact-viewer');

  viewers.forEach(viewer => {
    const controls = viewer.querySelectorAll('.artifact-button');
    const artifactElement = viewer.querySelector('img') || viewer.querySelector('.artifact-placeholder');

    controls.forEach(button => {
      button.addEventListener('click', () => {
        const action = button.getAttribute('aria-label');

        if (action === 'Toggle Focus Mode') {
          toggleArtifactFocus(viewer);
        } else if (action === 'Translate manuscript') {
          document.querySelectorAll('.interlinear-row').forEach(row => {
            row.classList.toggle('side-by-side');
          });
          // Visual feedback for toggle
          button.classList.add('active');
          setTimeout(() => button.classList.remove('active'), 2000);
        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
            button.classList.add('copied');
            const originalText = button.innerText;
            // If it's the icon button, we use the class for checkmark
            setTimeout(() => {
              button.classList.remove('copied');
            }, 2000);
          });
        }
      });
    });
  });

  function toggleArtifactFocus(viewer) {
    if (viewer.classList.contains('focus-mode-overlay')) {
      viewer.classList.remove('focus-mode-overlay');
      document.body.style.overflow = '';
    } else {
      viewer.classList.add('focus-mode-overlay');
      document.body.style.overflow = 'hidden';

      // Add a click-to-exit listener on the overlay itself (optional but good UX)
      viewer.addEventListener('click', (e) => {
        if (e.target === viewer) {
          viewer.classList.remove('focus-mode-overlay');
          document.body.style.overflow = '';
        }
      }, { once: true });
    }
  }
});
