export default function Book({ title, author, year, isAvailable, genre }) {
  const statusText = isAvailable ? "Доступна" : "На руках";

  return (
    <article
      style={{
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: 12,
        marginBottom: 10,
      }}
    >
      <h3 style={{ margin: "0 0 6px" }}>{title}</h3>

      <p style={{ margin: "4px 0" }}>
        <b>Автор:</b> {author}
      </p>
      <p style={{ margin: "4px 0" }}>
        <b>Год:</b> {year}
      </p>
      <p style={{ margin: "4px 0" }}>
        <b>Жанр:</b> {genre}
      </p>

      <p style={{ margin: "8px 0 0" }}>
        <b>Статус:</b>{" "}
        <span
          style={{ fontWeight: 700, color: isAvailable ? "green" : "crimson" }}
        >
          {statusText}
        </span>
      </p>
    </article>
  );
}
