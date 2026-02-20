export default function EventDetails({
  dates, // массив Date
  selectedDate, // Date
  onDateChange, // (Date) => void
  eventsForDate, // массив events для выбранной даты
  selectedEventId, // id выбранного события
  onEventChange, // (id) => void
}) {
  const formatDate = (d) => d.toISOString().slice(0, 10);

  return (
    <div className="card">
      <h1 className="title">Event Booking</h1>

      <div className="row">
        <label className="label">Дата</label>
        <select
          className="select"
          value={formatDate(selectedDate)}
          onChange={(e) => onDateChange(new Date(e.target.value))}
        >
          {dates.map((d) => (
            <option key={formatDate(d)} value={formatDate(d)}>
              {formatDate(d)}
            </option>
          ))}
        </select>
      </div>

      <div className="row">
        <label className="label">Мероприятие</label>
        <select
          className="select"
          value={selectedEventId ?? ""}
          onChange={(e) => onEventChange(Number(e.target.value))}
          disabled={eventsForDate.length === 0}
        >
          {eventsForDate.length === 0 ? (
            <option value="">Нет мероприятий</option>
          ) : (
            eventsForDate.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title}
              </option>
            ))
          )}
        </select>
      </div>
    </div>
  );
}
