import { useState } from 'react';
import { TROUBLESHOOT_SCENARIO_MISSIONS } from '../data/missions/index.js';
import { MODE_COPY } from '../data/modeCopy.js';
import MissionLab from '../components/MissionLab.jsx';
import ToolPageHeader from '../components/ToolPageHeader.jsx';

export default function TroubleshootingMode({ lang, onMissionWin }) {
  const C = MODE_COPY.troubleshoot;
  const [active, setActive] = useState(null);

  if (active) {
    return (
      <div className="mode-page">
        <ToolPageHeader eyebrow={C.title[lang]} title={active.title[lang]} subtitle={active.stakes[lang]} />
        <p className="mission-brief">{active.briefing[lang]}</p>
        <MissionLab mission={active} lang={lang} onWin={() => onMissionWin?.()} />
        <button type="button" className="btn" onClick={() => setActive(null)}>
          ← {C.pick[lang]}
        </button>
      </div>
    );
  }

  return (
    <div className="mode-page">
      <ToolPageHeader title={C.title[lang]} subtitle={C.sub[lang]} />
      <div className="mode-card-grid">
        {TROUBLESHOOT_SCENARIO_MISSIONS.map((m) => (
          <article key={m.id} className="ff-plate reg-marks pointer-glow mode-card mode-card-stack">
            <h3>{m.title[lang]}</h3>
            <p>{m.stakes[lang]}</p>
            <button type="button" className="btn primary" onClick={() => setActive(m)}>
              {C.launch[lang]} →
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}