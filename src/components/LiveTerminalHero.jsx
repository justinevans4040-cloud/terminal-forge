import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from '../effects/motion.js';
import ToolpathSparks from '../effects/ToolpathSparks.jsx';
import HubHeroDither from '../effects/HubHeroDither.jsx';

function buildSession(lesson, lang) {
  if (!lesson) {
    return [
      { kind: 'prompt', text: 'justi@forge:~/mission$' },
      { kind: 'cmd', text: 'cd drills' },
      { kind: 'out', text: lang === 'en' ? '[forge] drills module ready' : '[forge] módulo listo' },
      { kind: 'prompt', text: 'justi@forge:~/drills$' },
      { kind: 'cmd', text: 'ls -la' },
      { kind: 'out', text: 'total 8\ndrwxr-xr-x  today\n-rw-r--r--  warmup.sh' },
      { kind: 'prompt', text: 'justi@forge:~/drills$' },
      { kind: 'cmd', text: 'cat warmup.sh | head -2' },
      { kind: 'out', text: '#!/bin/bash\necho "Day 1 — warm up"' },
      { kind: 'prompt', text: 'justi@forge:~/drills$' },
      { kind: 'cmd', text: 'whoami' },
      { kind: 'out', text: 'justi' },
      { kind: 'prompt', text: 'justi@forge:~/drills$' },
      { kind: 'cmd', text: '' },
    ];
  }
  const ex = (lesson.example || '').trim();
  const out = (lesson.expectedOutput || '').trim();
  const title = lesson.title?.[lang] || lesson.title?.en || 'lesson';
  const lines = [
    { kind: 'prompt', text: 'justi@forge:~/tracks$' },
    { kind: 'cmd', text: `echo "next · ${title}"` },
    { kind: 'out', text: `next · ${title}` },
    { kind: 'prompt', text: 'justi@forge:~/tracks$' },
  ];
  if (ex) {
    lines.push({ kind: 'cmd', text: ex });
    if (out) lines.push({ kind: 'out', text: out });
    lines.push({ kind: 'prompt', text: 'justi@forge:~/tracks$' });
    lines.push({ kind: 'cmd', text: ex });
  } else {
    lines.push({ kind: 'cmd', text: 'help' });
    lines.push({ kind: 'out', text: lang === 'en' ? 'Type commands in the practice pane →' : 'Escribe en el panel de práctica →' });
    lines.push({ kind: 'prompt', text: 'justi@forge:~/tracks$' });
    lines.push({ kind: 'cmd', text: '' });
  }
  lines.push({ kind: 'prompt', text: 'justi@forge:~/tracks$' });
  lines.push({ kind: 'cmd', text: '' });
  return lines;
}

function renderLine(line) {
  if (line.kind === 'out') {
    return (
      <>
        {line.text}
        {'\n'}
      </>
    );
  }
  if (line.kind === 'prompt') {
    return (
      <>
        <span className="command-hero__prompt">{line.text} </span>
      </>
    );
  }
  return (
    <>
      <span className="command-hero__prompt"> </span>
      {line.text}
      {'\n'}
    </>
  );
}

export default function LiveTerminalHero({ lesson, lang, children }) {
  const reduced = useReducedMotion();
  const session = useMemo(() => buildSession(lesson, lang), [lesson, lang]);
  const [stepIdx, setStepIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  const step = session[stepIdx] || { kind: 'cmd', text: '' };
  const isTyping = step.kind === 'cmd';

  useEffect(() => {
    setStepIdx(0);
    setCharIdx(0);
  }, [session]);

  useEffect(() => {
    if (reduced) return undefined;
    if (step.kind === 'out' || step.kind === 'prompt') {
      const t = setTimeout(() => setStepIdx((i) => (i + 1) % session.length), 800);
      return () => clearTimeout(t);
    }
    if (charIdx < step.text.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), 20 + Math.random() * 16);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setStepIdx((i) => (i + 1) % session.length);
      setCharIdx(0);
    }, step.text ? 900 : 500);
    return () => clearTimeout(t);
  }, [charIdx, step, session, reduced]);

  const history = session.slice(0, stepIdx);
  const activeText = reduced || !isTyping ? step.text : step.text.slice(0, charIdx);
  const showCursor = isTyping && stepIdx === session.length - 1;

  return (
    <section
      className="command-hero mission-continue mission-continue--hero mission-continue--compact flagship-surface command-hero--motion"
      aria-label={lang === 'en' ? 'Mission preview' : 'Vista de misión'}
    >
      <HubHeroDither />
      <ToolpathSparks />
      <div className="command-hero__scanline" aria-hidden="true" />
      <div className="command-hero__grid">
        <div className="command-hero__terminal flagship-terminal-glass">
          <pre className="command-hero__screen" aria-live="polite">
            <code>
              {history.map((line, i) => (
                <span key={`${i}-${line.kind}`} className={`command-hero__line command-hero__line--${line.kind}`}>
                  {renderLine(line)}
                </span>
              ))}
              <span className={`command-hero__line command-hero__line--${step.kind} command-hero__line--active`}>
                {step.kind === 'out' ? (
                  <>
                    {activeText}
                    {'\n'}
                  </>
                ) : step.kind === 'prompt' ? (
                  <span className="command-hero__prompt">{activeText} </span>
                ) : (
                  <>
                    <span className="command-hero__prompt"> </span>
                    {activeText}
                  </>
                )}
                {showCursor ? <span className="command-hero__cursor" aria-hidden="true" /> : null}
                {isTyping && charIdx >= step.text.length ? '\n' : null}
              </span>
            </code>
          </pre>
        </div>
        <div className="command-hero__cta">{children}</div>
      </div>
    </section>
  );
}