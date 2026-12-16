import type { Metadata } from "next";
import { EventsView } from "./events-view";

export const metadata: Metadata = {
  title: "Дни профессий — Атлас профессий",
  description:
    "Форматы профориентационных мероприятий для школьников: экскурсии в компании, дни открытых дверей вузов и стажировки.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return <EventsView />;
}
