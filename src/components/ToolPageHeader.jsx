/** Full-width page header for Command Reference, Symbol Index, and learning modes. */
export default function ToolPageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <header className="tool-page-header ff-plate reg-marks pointer-glow">
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {subtitle ? <p className="tool-page-sub">{subtitle}</p> : null}
      {children}
    </header>
  );
}