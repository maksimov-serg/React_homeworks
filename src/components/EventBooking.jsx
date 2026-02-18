import { useState } from "react";
import EventDetails from "./EventDetails";
import SeatSelector from "./SeatSelector";

export default function EventBooking() {
  const event = {
    title: "Concert of the Year",
    date: "2023-12-01",
    location: "City Arena",
  };

  const seats = ["1A", "1B", "1C", "1D", "1E", "1F", "1G"];

  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat],
    );
  };

  return (
    <div className="container">
      <EventDetails
        title={event.title}
        date={event.date}
        location={event.location}
      />

      <SeatSelector
        seats={seats}
        selectedSeats={selectedSeats}
        onToggleSeat={toggleSeat}
      />

      <div className="selectedInfo">
        <b>Selected Seats:</b>{" "}
        {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
      </div>
      <button onClick={() => setSelectedSeats([])}>Очистить</button>
    </div>
  );
}
