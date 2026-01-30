import Book from "../book";

export default function BookShelf({ title, booksData }) {
  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ marginBottom: 12 }}>{title}</h2>

      {booksData.length === 0 ? (
        <p>Нет книг для отображения.</p>
      ) : (
        booksData.map((book) => (
          <Book
            key={book.id}
            title={book.title}
            author={book.author}
            year={book.year}
            isAvailable={book.isAvailable}
            genre={book.genre}
          />
        ))
      )}
    </section>
  );
}
