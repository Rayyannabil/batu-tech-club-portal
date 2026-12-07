import events from "@/data/events";

/** Find one event by its id (used in the URL, e.g. /events/cyber-ctf). */
export function getEvent(id) {
  return events.find((event) => event.id === id) ?? null;
}

export function isPast(event, now = Date.now()) {
  return new Date(event.end).getTime() < now;
}

export function seatsLeft(event) {
  return Math.max(event.capacity - event.registered, 0);
}

/** Upcoming events, soonest first. */
export function getUpcoming(now = Date.now()) {
  return events.filter((event) => !isPast(event, now)).sort((a, b) => new Date(a.start) - new Date(b.start));
}

/** Past events, most recent first. */
export function getPast(now = Date.now()) {
  return events.filter((event) => isPast(event, now)).sort((a, b) => new Date(b.start) - new Date(a.start));
}
