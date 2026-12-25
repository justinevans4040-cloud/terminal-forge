import { useState } from 'react';
import { GUIDED_PROJECTS } from '../data/guidedProjects.js';
import { MODE_COPY } from '../data/modeCopy.js';
import { matchCommand } from '../utils/commands.js';
import ToolPageHeader from '../components/ToolPageHeader.jsx';

export default function ProjectsMode({ lang }) {
  const C = MODE_COPY.projects;
  const [projectId, setProjectId] = useState(GUIDED_PROJECTS[0]?.id);
  const [stepIndex, setStepIndex] = useState(0);
  const [command, setCommand] = useState('');
  const [status, setStatus] = useState('');
  const [hintOpen, setHintOpen] = useState(false);
  const [doneProjects, setDoneProjects] = useState(() => new Set());

  const project = GUIDED_PROJECTS.find((p) => p.id === projectId) || GUIDED_PROJECTS[0];
  const step = project?.steps[stepIndex];

  function submit() {
    if (!step) return;
    const result = matchCommand(command, step.accept, lang);
    if (result.ok) {
      const next = stepIndex + 1;
      if (next >= project.steps.length) {
        setDoneProjects((prev) => new Set(prev).add(project.id));
        setStepIndex(0);
        setCommand('');
        setStatus(C.complete[lang]);
        return;
      }
      setStepIndex(next);
      setCommand('');
      setHintOpen(false);
      setStatus(lang === 'en' ? 'Step complete.' : 'Paso completo.');
    } else {
      setStatus(result.note || (lang === 'en' ? 'Try again.' : 'Intenta de nuevo.'));
    }
  }

  const projectDone = doneProjects.has(project.id);

  return (
    <div className="mode-page">
      <ToolPageHeader title={C.title[lang]} subtitle={C.sub[lang]} />
      <div className="project-picker">
        {GUIDED_PROJECTS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`btn${p.id === projectId ? ' primary' : ''}`}
            onClick={() => {
              setProjectId(p.id);
              setStepIndex(0);
              setCommand('');
              setStatus('');
              setHintOpen(false);
            }}
          >
            {p.title[lang]}
          </button>
        ))}
      </div>
      <section className="ff-plate reg-marks mode-panel">
        <h3>{project.title[lang]}</h3>
        <p>{project.desc[lang]}</p>
        {projectDone ? (
          <p className="check-msg">{C.complete[lang]}</p>
        ) : (
          <>
            <p className="dim-line">
              {C.step[lang]} {stepIndex + 1}/{project.steps.length}
            </p>
            <p>{step.prompt[lang]}</p>
            <div className="terminal compact-term">
              <div className="prompt">
                <b>$</b>
                <input
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && submit()}
                  spellCheck={false}
                  autoComplete="off"
                  aria-label={lang === 'en' ? 'Project command' : 'Comando del proyecto'}
                />
              </div>
            </div>
            <div className="actions">
              <button type="button" className="btn" onClick={() => setHintOpen((v) => !v)}>
                {hintOpen
                  ? lang === 'en'
                    ? 'Hide hint'
                    : 'Ocultar pista'
                  : lang === 'en'
                    ? 'Show hint'
                    : 'Mostrar pista'}
              </button>
              <button type="button" className="btn primary" onClick={submit}>
                {lang === 'en' ? 'Run' : 'Ejecutar'}
              </button>
              <span className="status">{status}</span>
            </div>
            {hintOpen ? <p className="hint-text">{step.hint[lang]}</p> : null}
          </>
        )}
      </section>
    </div>
  );
}