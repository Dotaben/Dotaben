/**
 * CiteTool.js
 * Manages bibliography references and the copy-citation tool.
 */
document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-citation-btn');

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const mla = copyBtn.getAttribute('data-mla');
            const chicago = copyBtn.getAttribute('data-chicago');
            const citationText = `MLA: ${mla}\nChicago: ${chicago}`;

            navigator.clipboard.writeText(citationText).then(() => {
                const originalText = copyBtn.innerText;
                copyBtn.innerText = '✓ Copied!';
                copyBtn.classList.add('copied');

                setTimeout(() => {
                    copyBtn.innerText = originalText;
                    copyBtn.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy citation:', err);
            });
        });
    }

    // Support for inline CiteTooltips as well
    const tooltips = document.querySelectorAll('.cite-tooltip-container');
    tooltips.forEach(container => {
        container.addEventListener('click', (e) => {
            const textToCopy = container.querySelector('.cite-tooltip-text').innerText;
            navigator.clipboard.writeText(textToCopy).then(() => {
                const feedback = document.createElement('span');
                feedback.className = 'cite-feedback';
                feedback.innerText = ' ✓';
                feedback.style.color = 'var(--accent-primary)';

                container.appendChild(feedback);
                setTimeout(() => feedback.remove(), 2000);
            });
        });
    });
});
