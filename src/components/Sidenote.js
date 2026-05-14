/**
 * Sidenote component for marginalia.
 * Traditional manuscript-style commentary placed in the gutters.
 */
export const Sidenote = ({ children }) => {
  return (
    <aside className="sidenote">
      {children}
    </aside>
  );
};
