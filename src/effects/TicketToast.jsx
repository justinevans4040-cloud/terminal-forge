import { useEffect } from 'react';

export default function TicketToast({ tickets, onDismiss }) {
  useEffect(() => {
    if (!tickets.length) return undefined;
    const t = setTimeout(() => onDismiss(tickets[0]?.id), 4200);
    return () => clearTimeout(t);
  }, [tickets, onDismiss]);

  if (!tickets.length) return null;

  return (
    <div className="ticket-stack" aria-live="polite">
      {tickets.map((t) => (
        <div key={t.id} className="ticket-toast">
          <span className="ticket-perf">{t.perf}</span>
          <strong>{t.title}</strong>
          <p>{t.body}</p>
        </div>
      ))}
    </div>
  );
}