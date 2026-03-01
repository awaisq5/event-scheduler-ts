import { useMemo, useState } from "react";
import { eventApi } from "../api/eventApi";
import EventForm from "../components/EventForm";
import EventCard from "../components/EventCard";
import type { EventInput } from "../schema/event";

export default function EventsPage() {
  const [refresh, setRefresh] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const events = useMemo(() => {
    // refresh triggers re-read
    void refresh;
    return eventApi.list();
  }, [refresh]);

  function handleCreate(input: EventInput) {
    setError(null);
    const res = eventApi.create(input);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setRefresh((p) => p + 1);
  }

  function handleDelete(id: string) {
    setError(null);
    const res = eventApi.remove(id);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setRefresh((p) => p + 1);
  }

  return (
    <section>
      <h2>Events</h2>
      {error ? <p className="error">{error}</p> : null}

      <div className="twoCol">
        <div>
          <h3>Create event</h3>
          <EventForm submitLabel="Create" onSubmit={handleCreate} />
        </div>

        <div>
          <h3>All events</h3>
          <div className="stack">
            {events.length === 0 ? <p className="muted">No events yet.</p> : null}
            {events.map((e) => (
              <EventCard key={e.id} event={e} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}