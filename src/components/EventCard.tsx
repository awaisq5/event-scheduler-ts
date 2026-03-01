import { Link } from "react-router-dom";
import type { Event } from "../schema/event";

type Props = {
  event: Event;
  onDelete: (id: string) => void;
};

export default function EventCard({ event, onDelete }: Props) {
  return (
    <div className="card">
      <div className="card__top">
        <h3 className="card__title">{event.title}</h3>
        <button className="btn btn--danger" onClick={() => onDelete(event.id)}>
          Delete
        </button>
      </div>

      <p className="muted">
        {event.date} • {event.time} {event.location ? `• ${event.location}` : ""}
      </p>

      {event.description ? <p className="card__desc">{event.description}</p> : null}

      <Link className="link" to={`/events/${event.id}`}>
        View details →
      </Link>
    </div>
  );
}