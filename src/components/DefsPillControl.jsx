/** Filled segmented control for definition/help depth (replaces native select chrome). */
export default function DefsPillControl({ value, onChange, options, ariaLabel }) {
  return (
    <div className="defs-pill-control" role="radiogroup" aria-label={ariaLabel}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={value === opt.value}
          className={`defs-pill-control__opt flagship-pill snap-focus${value === opt.value ? ' is-on' : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}