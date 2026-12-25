export default function BrushedMetal({ className = '', children }) {
  return (
    <div className={`brushed-metal ${className}`.trim()} aria-hidden="true">
      <div className="brushed-metal-spin" />
      {children}
    </div>
  );
}