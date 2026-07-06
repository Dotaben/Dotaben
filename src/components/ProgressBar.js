/**
 * ProgressBar Vanilla JS Implementation
 * Tracks scroll progress and updates the progress bar fill.
 */
document.addEventListener('DOMContentLoaded', () => {
  const progressBarFill = document.querySelector('.progress-bar-fill');
  if (!progressBarFill) return;

  const updateProgressBar = () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBarFill.style.width = scrolled + "%";
  };

  window.addEventListener('scroll', updateProgressBar);
  // Initialize on load
  updateProgressBar();
});
