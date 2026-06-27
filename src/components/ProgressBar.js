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

    if (height <= 0) {
      progressBarFill.style.width = "0%";
      return;
    }

    const scrolled = (winScroll / height) * 100;
    progressBarFill.style.width = Math.min(Math.max(scrolled, 0), 100) + "%";
  };

  window.addEventListener('scroll', updateProgressBar);
  // Initial call to set state
  updateProgressBar();
});
