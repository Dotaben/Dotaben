/**
 * ArtifactViewer component for manuscript analysis.
 * Ensures accessibility with ARIA labels on icon-only buttons.
 */
export const ArtifactViewer = ({ artifactSrc, title }) => {
  return (
    <div className="artifact-viewer">
      <img src={artifactSrc} alt={title} style={{ maxWidth: '100%' }} />
      <div className="artifact-controls">
        <button
          className="artifact-button"
          aria-label="Translate manuscript"
          title="Translate"
        >
          <span aria-hidden="true">文</span>
        </button>
        <button
          className="artifact-button"
          aria-label="Toggle Focus Mode"
          title="Focus Mode"
        >
          <span aria-hidden="true">🔍</span>
        </button>
        <button
          className="artifact-button"
          aria-label="Cite this artifact"
          title="Cite"
        >
          <span aria-hidden="true">📜</span>
        </button>
      </div>
    </div>
  );
};
