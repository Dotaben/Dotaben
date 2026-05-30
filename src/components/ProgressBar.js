/**
 * ProgressBar Vanilla JS Implementation (Scribe Header)
 * Tracks scroll progress and updates the progress bar fill.
 * Designed to look like a thin red ink line.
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
    progressBarFill.style.width = scrolled + "%";
  };

  window.addEventListener('scroll', updateProgressBar);
  window.addEventListener('resize', updateProgressBar);
  updateProgressBar();
});
