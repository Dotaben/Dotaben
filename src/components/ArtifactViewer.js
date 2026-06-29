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
          viewer.classList.toggle('focus-mode');
          if (viewer.classList.contains('focus-mode')) {
             viewer.style.position = 'fixed';
             viewer.style.top = '0';
             viewer.style.left = '0';
             viewer.style.width = '100vw';
             viewer.style.height = '100vh';
             viewer.style.zIndex = '1000';
             viewer.style.backgroundColor = 'rgba(0,0,0,0.9)';
             viewer.style.display = 'flex';
             viewer.style.flexDirection = 'column';
             viewer.style.alignItems = 'center';
             viewer.style.justifyContent = 'center';
             if (artifactElement) {
                artifactElement.style.maxHeight = '90vh';
                artifactElement.style.maxWidth = '90vw';
             }
          } else {
             viewer.style = '';
             if (artifactElement) {
                artifactElement.style = '';
             }
          }
        } else if (action === 'Translate manuscript') {
           // Toggle side-by-side on all interlinear rows as a demonstration
           const rows = document.querySelectorAll('.interlinear-row');
           rows.forEach(row => row.classList.toggle('side-by-side'));

           button.classList.add('success');
           const originalText = button.innerHTML;
           button.innerHTML = '✓';
           setTimeout(() => {
             button.classList.remove('success');
             button.innerHTML = originalText;
           }, 2000);
        } else if (action === 'Cite this artifact') {
          const citation = viewer.dataset.citation || 'Artifact from Digital Scriptorium';
          navigator.clipboard.writeText(citation).then(() => {
            button.classList.add('success');
            const originalText = button.innerHTML;
            button.innerHTML = '✓';
            setTimeout(() => {
              button.classList.remove('success');
              button.innerHTML = originalText;
            }, 2000);
          });
        }
      });
    });
  });
});
