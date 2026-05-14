/**
 * "Cite this" tooltip for academic sharing.
 */
export const CiteTooltip = ({ citation, children }) => {
  return (
    <span className="cite-tooltip-container">
      {children}
      <span className="cite-tooltip-text">
        {citation}
        <br />
        <small>(Click to copy citation)</small>
      </span>
    </span>
  );
};
