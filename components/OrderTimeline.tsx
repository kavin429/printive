import { dateLabel } from "@/lib/format";
import type { TrackingEvent } from "@/lib/types";

export function OrderTimeline({ events }: { events: TrackingEvent[] }) {
  if (events.length === 0) {
    return <p className="text-sm text-[var(--muted)]">No tracking updates yet.</p>;
  }

  return (
    <ol className="mt-4 space-y-0">
      {events.map((event, index) => (
        <li key={event.id} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span className={`h-3 w-3 shrink-0 rounded-full ${index === events.length - 1 ? "bg-[var(--lime-ink)]" : "bg-[var(--lime)]"}`} />
            {index < events.length - 1 && <span className="w-0.5 flex-1 bg-[var(--border)]" />}
          </div>
          <div className="pb-6">
            <p className="font-bold">{event.status}</p>
            <p className="text-xs text-[var(--muted)]">{dateLabel(event.created_at)}</p>
            {event.location && <p className="text-sm">Location: {event.location}</p>}
            {event.note && <p className="text-sm">{event.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
