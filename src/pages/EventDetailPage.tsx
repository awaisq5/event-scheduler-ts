import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { eventApi } from "../api/eventApi";
import EventForm from "../components/EventForm";
import type { EventInput } from "../schema/event";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);

  const event = useMemo(() => {
    void refresh;
    if (!id) return null;
    return eventApi.get(id);
  }, [id, refresh]);

  if (!id) return <p className="error">Missing event id.</p>;
  if (!event) return <p className="error">Event not found.</p>;
  const eventId = id;

  function handleUpdate(input: EventInput) {
    setError(null);
    const res = eventApi.update(eventId, input);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setRefresh((p) => p + 1);
  }

  function handleDelete() {
    setError(null);
    const res = eventApi.remove(eventId);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    nav("/events");
  }

  const initial: EventInput = {
    title: event.title,
    description: event.description,
    date: event.date,
    time: event.time,
    location: event.location,
  };

  return (
    <section>
      <h2>Event detail</h2>
      {error ? <p className="error">{error}</p> : null}

      <div className="row">
        <button className="btn" onClick={() => nav("/events")}>
          ← Back
        </button>
        <button className="btn btn--danger" onClick={handleDelete}>
          Delete event
        </button>
      </div>

      <h3>Edit event</h3>
      <EventForm initialValue={initial} submitLabel="Update" onSubmit={handleUpdate} />
    </section>
  );
}