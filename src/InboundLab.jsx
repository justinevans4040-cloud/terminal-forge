import { useState } from "react";
import { getInboundScenario } from "./data/forgefrontInbound.js";

export default function InboundLab({ claims, lang, onDismiss }) {
  const scenario = getInboundScenario(claims.scenario_id);
  const [notes, setNotes] = useState("");
  const [answers, setAnswers] = useState({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const L = lang === "es" ? "es" : "en";

  if (!scenario) {
    return (
      <div className="inbound-lab" data-testid="tf-inbound-lab">
        <h2>Unknown lab</h2>
        <p>Scenario `{claims.scenario_id}` is not in the ForgeFront allowlist.</p>
        <button type="button" onClick={onDismiss}>
          Close
        </button>
      </div>
    );
  }

  const items = scenario.items ?? [];

  return (
    <div className="inbound-lab" data-testid="tf-inbound-lab">
      <p className="eyebrow">ForgeFront inbound lab</p>
      <h2>{scenario.title[L]}</h2>
      <ul>
        {(scenario.objectives?.[L] ?? []).map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
      <p>{typeof scenario.prompt === "string" ? scenario.prompt : scenario.prompt?.[L]}</p>
      {items.map((item) => (
        <div key={item.id} className="inbound-item" data-testid={`tf-inbound-item-${item.id}`}>
          <p>{item.prompt[L]}</p>
          <div className="choices">
            {item.choices.map((c) => (
              <button
                key={c.id}
                type="button"
                data-testid={`tf-inbound-choice-${item.id}-${c.id}`}
                onClick={() => setAnswers((a) => ({ ...a, [item.id]: c.id }))}
              >
                {c.label[L]}
                {answers[item.id] === c.id ? " ✓" : ""}
              </button>
            ))}
          </div>
        </div>
      ))}
      <textarea
        data-testid="tf-inbound-notes"
        rows={5}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder={L === "es" ? "Escribe tu razonamiento aquí…" : "Write your reasoning here…"}
      />
      <div className="inbound-actions">
        <button
          type="button"
          data-testid="tf-inbound-complete"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            const result = await window.forgefrontInbound.completeLab({
              launchId: claims.launch_id,
              scenarioId: claims.scenario_id,
              checkId: scenario.checkId ?? "scored-practice",
              notes: notes.trim(),
              answers,
            });
            setBusy(false);
            setStatus(result.message);
            if (result.ok) {
              window.setTimeout(onDismiss, 800);
            }
          }}
        >
          {L === "es" ? "Enviar práctica" : "Submit practice"}
        </button>
        <button type="button" onClick={onDismiss}>
          {L === "es" ? "Cerrar" : "Close"}
        </button>
      </div>
      {status ? <p data-testid="tf-inbound-status">{status}</p> : null}
    </div>
  );
}
