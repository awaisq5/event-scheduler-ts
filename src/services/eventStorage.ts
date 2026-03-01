import { EventSchema, EventInputSchema, type Event, type EventInput } from "../schema/event";

const EVENTS_KEY = "es_events";

function safeParseJSON(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getEvents(): Event[] {
  const parsed = safeParseJSON(localStorage.getItem(EVENTS_KEY));
  if (!parsed) return [];

  const rawArr = Array.isArray(parsed) ? parsed : [];
  const events: Event[] = [];

  for (const item of rawArr) {
    const r = EventSchema.safeParse(item);
    if (r.success) events.push(r.data);
  }

  // newest first
  return events.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function saveEvents(events: Event[]) {
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
}

export function createEvent(input: EventInput): { ok: true; event: Event } | { ok: false; message: string } {
  const parsed = EventInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid input" };

  const now = new Date().toISOString();
  const newEvent: Event = {
    id: crypto.randomUUID(),
    ...parsed.data,
    createdAt: now,
    updatedAt: now,
  };

  const events = getEvents();
  saveEvents([newEvent, ...events]);
  return { ok: true, event: newEvent };
}

export function updateEvent(
  id: string,
  input: EventInput
): { ok: true; event: Event } | { ok: false; message: string } {
  const parsed = EventInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid input" };

  const events = getEvents();
  const idx = events.findIndex((e) => e.id === id);
  if (idx === -1) return { ok: false, message: "Event not found." };

  const updated: Event = {
    ...events[idx],
    ...parsed.data,
    updatedAt: new Date().toISOString(),
  };

  const next = [...events];
  next[idx] = updated;
  saveEvents(next);
  return { ok: true, event: updated };
}

export function deleteEvent(id: string): { ok: true } | { ok: false; message: string } {
  const events = getEvents();
  const next = events.filter((e) => e.id !== id);
  if (next.length === events.length) return { ok: false, message: "Event not found." };
  saveEvents(next);
  return { ok: true };
}

export function getEventById(id: string): Event | null {
  return getEvents().find((e) => e.id === id) ?? null;
}