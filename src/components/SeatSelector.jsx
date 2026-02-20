export default function SeatSelector({ seats, chosenSeatIds, onToggleSeat }) {
  return (
    <div className="card">
      <h2 className="subtitle">Выбор мест</h2>

      {seats.length === 0 ? (
        <p className="muted">Сначала выберите дату и мероприятие</p>
      ) : (
        <div className="seats">
          {seats.map((seat) => {
            const isTaken = seat.isSelected; // занято из данных
            const isChosen = chosenSeatIds.includes(seat.id);

            return (
              <button
                key={seat.id}
                type="button"
                className={[
                  "seat",
                  isTaken ? "seatTaken" : "",
                  isChosen ? "seatChosen" : "",
                ].join(" ")}
                disabled={isTaken}
                onClick={() => onToggleSeat(seat.id)}
                title={isTaken ? "Место занято" : "Выбрать/убрать"}
              >
                {seat.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="info">
        <b>Selected Seats:</b>{" "}
        {chosenSeatIds.length === 0 ? "None" : chosenSeatIds.join(", ")}
      </div>
    </div>
  );
}
