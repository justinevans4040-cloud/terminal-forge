import { useEffect, useRef, useState } from "react";
import { loadSuiteNotepad, saveSuiteNotepad } from "./utils/suiteNotepad.js";

const COPY = {
  en: {
    title: "Scratch pad",
    hint: "Same pad as your ForgeFront learning apps — bring the messy thoughts into the lab.",
    placeholder: "Notes from the course land here. Lab answers still go in the scored notes box.",
  },
  es: {
    title: "Bloc de notas",
    hint: "El mismo bloc que en las apps de aprendizaje ForgeFront — trae el lío al laboratorio.",
    placeholder: "Aquí llegan las notas del curso. Las respuestas del lab van en el cuadro calificado.",
  },
};

export default function SuiteNotepad({ lang = "en" }) {
  const X = COPY[lang] || COPY.en;
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);
  const saveTimer = useRef(null);

  useEffect(() => {
    let alive = true;
    loadSuiteNotepad().then((snap) => {
      if (!alive) return;
      setText(snap.text);
      setReady(true);
    });
    return () => {
      alive = false;
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, []);

  function onChange(next) {
    setText(next);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveSuiteNotepad(next);
    }, 280);
  }

  return (
    <aside className="tf-suite-notepad" data-testid="tf-suite-notepad" aria-label={X.title}>
      <p className="tf-suite-notepad-title">{X.title}</p>
      <p className="tf-suite-notepad-hint">{X.hint}</p>
      <textarea
        className="tf-suite-notepad-input"
        data-testid="tf-suite-notepad-input"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder={X.placeholder}
        spellCheck
        disabled={!ready}
      />
    </aside>
  );
}
