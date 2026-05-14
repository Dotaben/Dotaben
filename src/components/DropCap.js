/**
 * DropCap component for the start of major sections.
 * Stylized initials to provide a "Scribe" touch.
 */
export const DropCap = ({ letter, lang = "en" }) => {
  return (
    <span className="drop-cap" lang={lang}>
      {letter}
    </span>
  );
};
