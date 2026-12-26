export default function LangPillControl({ value, onChange }) {
  return (
    <div className="lang-pill-control" role="radiogroup" aria-label="Language">
      {[
        { id: 'en', label: 'EN' },
        { id: 'es', label: 'ES' },
      ].map((opt) => (
        <button
          key={opt.id}
          type="button"
          role="radio"
          aria-checked={value === opt.id}
          className={`lang-pill-control__opt flagship-pill snap-focus${value === opt.id ? ' is-on' : ''}`}
          onClick={() => onChange(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}