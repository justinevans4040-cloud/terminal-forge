/** Full-width page header for Command Reference, Symbol Index, and learning modes. */
export default function ToolPageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <header className="tool-page-header tool-page-header--flagship flagship-surface pointer-glow">
      <div className="tool-page-header__row">
        <span className="tool-page-emblem" aria-hidden="true" />
        <div>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2 className="flagship-display">{title}</h2>
        </div>
      </div>
      {subtitle ? <p className="tool-page-sub">{subtitle}</p> : null}
      {children}
    </header>
  );
}