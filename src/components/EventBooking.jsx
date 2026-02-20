import { useMemo, useState } from "react";
import EventDetails from "./EventDetails";
import SeatSelector from "./SeatSelector";

const eventsData = [
  {
    id: 237632,
    date: new Date("2026-03-21"),
    events: [
      {
        id: 7843687,
        title: "Gorvin Show",
        seats: [
          { id: 1, label: "2a", isSelected: false },
          { id: 2, label: "2b", isSelected: false },
          { id: 3, label: "2c", isSelected: true },
          { id: 4, label: "3a", isSelected: false },
          { id: 5, label: "3b", isSelected: false },
          { id: 6, label: "3c", isSelected: false },
        ],
      },
      {
        id: 7843688,
        title: "Comedy Night",
        seats: [
          { id: 1, label: "A1", isSelected: false },
          { id: 2, label: "A2", isSelected: true },
          { id: 3, label: "A3", isSelected: false },
          { id: 4, label: "B1", isSelected: false },
          { id: 5, label: "B2", isSelected: false },
        ],
      },
    ],
  },
  {
    id: 237633,
    date: new Date("2026-03-22"),
    events: [
      {
        id: 7843689,
        title: "Rock Concert",
        seats: [
          { id: 1, label: "1a", isSelected: true },
          { id: 2, label: "1b", isSelected: false },
          { id: 3, label: "1c", isSelected: true },
          { id: 4, label: "2a", isSelected: false },
        ],
      },
    ],
  },
  {
    id: 237634,
    date: new Date("2026-03-23"),
    events: [
      {
        id: 7843690,
        title: "Magic Show",
        seats: [
          { id: 1, label: "Front 1", isSelected: false },
          { id: 2, label: "Front 2", isSelected: false },
          { id: 3, label: "Front 3", isSelected: true },
          { id: 4, label: "Back 1", isSelected: false },
        ],
      },
      {
        id: 7843691,
        title: "Jazz Evening",
        seats: [
          { id: 1, label: "VIP 1", isSelected: true },
          { id: 2, label: "VIP 2", isSelected: true },
          { id: 3, label: "VIP 3", isSelected: false },
        ],
      },
    ],
  },
];

const dateKey = (d) => d.toISOString().slice(0, 10);

export default function EventBooking() {
  const dates = useMemo(() => eventsData.map((d) => d.date), []);

  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedEventId, setSelectedEventId] = useState(
    eventsData[0]?.events[0]?.id ?? null,
  );

  // выбранные места пользователя (мы не меняем seats.isSelected — это "занято")
  const [chosenSeatIds, setChosenSeatIds] = useState([]);

  const dayBlock = useMemo(
    () => eventsData.find((d) => dateKey(d.date) === dateKey(selectedDate)),
    [selectedDate],
  );

  const eventsForDate = dayBlock?.events ?? [];

  const selectedEvent = useMemo(
    () =>
      eventsForDate.find((e) => e.id === selectedEventId) ??
      eventsForDate[0] ??
      null,
    [eventsForDate, selectedEventId],
  );

  const seats = selectedEvent?.seats ?? [];

  const handleDateChange = (newDate) => {
    setSelectedDate(newDate);

    // при смене даты выбираем первое событие этой даты и чистим выбор мест
    const newDay = eventsData.find((d) => dateKey(d.date) === dateKey(newDate));
    const firstEventId = newDay?.events?.[0]?.id ?? null;

    setSelectedEventId(firstEventId);
    setChosenSeatIds([]);
  };

  const handleEventChange = (eventId) => {
    setSelectedEventId(eventId);
    setChosenSeatIds([]); // логично очищать выбор мест при смене события
  };

  const toggleSeat = (seatId) => {
    setChosenSeatIds((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId],
    );
  };

  return (
    <div className="container">
      <EventDetails
        dates={dates}
        selectedDate={selectedDate}
        onDateChange={handleDateChange}
        eventsForDate={eventsForDate}
        selectedEventId={selectedEventId}
        onEventChange={handleEventChange}
      />

      <SeatSelector
        seats={seats}
        chosenSeatIds={chosenSeatIds}
        onToggleSeat={toggleSeat}
      />

      <div className="card actions">
        <button
          type="button"
          className="btn"
          onClick={() => setChosenSeatIds([])}
          disabled={chosenSeatIds.length === 0}
        >
          Очистить выбор
        </button>

        <button
          type="button"
          className="btnPrimary"
          disabled={!selectedEvent || chosenSeatIds.length === 0}
          onClick={() => alert("Бронь: " + chosenSeatIds.join(", "))}
        >
          Забронировать
        </button>
      </div>
    </div>
  );
}
