import type { Event, EventInput } from "../schema/event";
import { createEvent, deleteEvent, getEventById, getEvents, updateEvent } from "../services/eventStorage";

export const eventApi = {
  list(): Event[] {
    return getEvents();
  },
  get(id: string): Event | null {
    return getEventById(id);
  },
  create(input: EventInput) {
    return createEvent(input);
  },
  update(id: string, input: EventInput) {
    return updateEvent(id, input);
  },
  remove(id: string) {
    return deleteEvent(id);
  },
};