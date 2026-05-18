/**
 * Citation Tool Vanilla JS Implementation
 * Provides Copy Citation functionality for MLA and Chicago styles.
 */
document.addEventListener('DOMContentLoaded', () => {
  const articles = document.querySelectorAll('article');

  articles.forEach(article => {
    const mla = article.getAttribute('data-mla');
    const chicago = article.getAttribute('data-chicago');

    if (mla || chicago) {
      const container = document.createElement('div');
      container.className = 'citation-tool';
      container.innerHTML = `
        <h3>Cite this Article</h3>
        <div class="citation-options">
          ${mla ? `
            <div class="citation-format">
              <label>MLA Style</label>
              <code class="citation-text" id="mla-text">${mla}</code>
              <button class="copy-citation-btn" data-target="mla-text">Copy MLA</button>
            </div>
          ` : ''}
          ${chicago ? `
            <div class="citation-format">
              <label>Chicago Style</label>
              <code class="citation-text" id="chicago-text">${chicago}</code>
              <button class="copy-citation-btn" data-target="chicago-text">Copy Chicago</button>
            </div>
          ` : ''}
        </div>
      `;

      article.appendChild(container);
    }
  });

  document.querySelectorAll('.copy-citation-btn').forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-target');
      const text = document.getElementById(targetId).innerText;

      navigator.clipboard.writeText(text).then(() => {
        const originalText = button.innerText;
        button.innerText = 'Copied!';
        button.style.backgroundColor = 'var(--color-oxblood)';
        button.style.color = 'white';

        setTimeout(() => {
          button.innerText = originalText;
          button.style.backgroundColor = '';
          button.style.color = '';
        }, 2000);
      });
    });
  });
});
