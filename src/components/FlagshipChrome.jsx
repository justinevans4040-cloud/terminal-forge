export default function FlagshipChrome({ lang, hubProgressPct, xpEarned = 0, controls = null, buildSha = '' }) {
  return (
    <header className="flagship-titlebar" aria-label={lang === 'en' ? 'Application chrome' : 'Marco de la aplicación'}>
      <div className="flagship-titlebar__left">
        <span className="flagship-titlebar__dot" aria-hidden="true" />
        <span className="flagship-titlebar__dot" aria-hidden="true" />
        <span className="flagship-titlebar__dot" aria-hidden="true" />
      </div>
      <div className="flagship-titlebar__brand flagship-display">Terminal Forge</div>
      <div className="flagship-titlebar__right">
        {controls}
        <span className="flagship-chip">{lang === 'en' ? 'Operator' : 'Operador'}</span>
        <span className="flagship-chip">{hubProgressPct}%</span>
        <span className="flagship-chip flagship-xp-meter" data-xp-meter>
          {xpEarned} XP
        </span>
        {buildSha ? (
          <span className="flagship-build-stamp flagship-build-stamp--titlebar" data-build-stamp>
            {buildSha}
          </span>
        ) : null}
      </div>
    </header>
  );
}