export default function SeatSelector({ seats, selectedSeats, onToggleSeat }) {
  return (
    <div className="seats">
      {seats.map((seat) => {
        const isSelected = selectedSeats.includes(seat);

        return (
          <button
            key={seat}
            className={`seat ${isSelected ? "seatSelected" : ""}`}
            onClick={() => onToggleSeat(seat)}
          >
            {seat}
          </button>
        );
      })}
    </div>
  );
}
