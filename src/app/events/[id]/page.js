import { notFound } from "next/navigation";
import events from "@/data/events";
import { getEvent } from "@/lib/events";
import EventDetailsView from "./EventDetailsView";

// Static export: build one HTML page per event at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return events.map((event) => ({ id: event.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const event = getEvent(id);
  return { title: event ? event.title : "Event" };
}

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  const event = getEvent(id);
  if (!event) notFound();
  return <EventDetailsView event={event} />;
}
