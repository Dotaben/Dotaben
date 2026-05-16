/**
 * CiteTooltip.js
 * Handles marginalia citations and the global Copy Citation tool.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Marginalia Tooltips
    const citations = document.querySelectorAll('.citation-ref');

    citations.forEach(cit => {
        cit.addEventListener('click', (e) => {
            const citeId = cit.getAttribute('data-cite-id');
            const note = document.getElementById(citeId);
            if (note) {
                note.scrollIntoView({ behavior: 'smooth', block: 'center' });
                note.classList.add('highlight-note');
                setTimeout(() => note.classList.remove('highlight-note'), 2000);
            }
        });
    });

    // 2. Initialize Global Copy Citation Tool
    const copyBtn = document.getElementById('copy-citation-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const mla = "Bible ReAnimated. \"The Granville Sharp Rule: 2 Peter 1:1 and Titus 2:13.\" The Digital Scriptorium, Oct. 2023.";
            const chicago = "Bible ReAnimated. \"The Granville Sharp Rule: 2 Peter 1:1 and Titus 2:13.\" The Digital Scriptorium. October 2023. https://scriptorium.example.com/2peter1-1";

            const citationText = `MLA Style:\n${mla}\n\nChicago Style:\n${chicago}`;

            navigator.clipboard.writeText(citationText).then(() => {
                const originalText = copyBtn.innerText;
                copyBtn.innerText = "Copied!";
                copyBtn.style.backgroundColor = "#28a745";
                setTimeout(() => {
                    copyBtn.innerText = originalText;
                    copyBtn.style.backgroundColor = "";
                }, 2000);
            });
        });
    }
});
