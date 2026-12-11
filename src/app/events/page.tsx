import { EventsView } from "./events-view";

export const metadata = {
  title: "Дни профессий — Атлас профессий",
  description:
    "Форматы профориентационных мероприятий для школьников: экскурсии в компании, дни открытых дверей вузов и стажировки.",
};

export default function EventsPage() {
  return <EventsView />;
}
