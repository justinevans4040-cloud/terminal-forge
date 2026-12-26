import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from '../effects/motion.js';
import ToolpathSparks from '../effects/ToolpathSparks.jsx';
import HubHeroDither from '../effects/HubHeroDither.jsx';

function linesFromLesson(lesson) {
  if (!lesson) return ['$ cd ~/mission', '$ ls -la', '$ echo "resume"'];
  const ex = lesson.example?.trim();
  if (ex) {
    return [`$ ${ex}`, lesson.expectedOutput ? `# ${lesson.expectedOutput.split('\n')[0]}` : '$ _'];
  }
  return [`$ # ${lesson.title?.en || 'lesson'}`, '$ _'];
}

export default function LiveTerminalHero({ lesson, lang, children }) {
  const reduced = useReducedMotion();
  const script = useMemo(() => linesFromLesson(lesson), [lesson]);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  const currentLine = script[lineIdx] || '';
  const visible = reduced ? currentLine : currentLine.slice(0, charIdx);

  useEffect(() => {
    if (reduced) return undefined;
    const full = script[lineIdx] || '';
    if (charIdx < full.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), 28 + Math.random() * 24);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIdx((i) => (i + 1) % script.length);
      setCharIdx(0);
    }, 1400);
    return () => clearTimeout(t);
  }, [charIdx, lineIdx, script, reduced]);

  return (
    <section
      className="command-hero mission-continue mission-continue--hero mission-continue--compact flagship-surface"
      aria-label={lang === 'en' ? 'Mission preview' : 'Vista de misión'}
    >
      <HubHeroDither />
      <ToolpathSparks />
      <div className="command-hero__grid">
        <div className="command-hero__terminal flagship-terminal-glass">
          <pre className="command-hero__screen" aria-live="polite">
            <code>
              {script.slice(0, lineIdx).map((l, i) => (
                <span key={`${i}-${l}`} className="command-hero__line">
                  {l}
                  {'\n'}
                </span>
              ))}
              <span className="command-hero__line command-hero__line--active">
                {visible}
                <span className="command-hero__cursor" aria-hidden="true" />
              </span>
            </code>
          </pre>
        </div>
        <div className="command-hero__cta">{children}</div>
      </div>
    </section>
  );
}