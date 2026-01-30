import BookShelf from "./components/bookShelf";

export default function App() {
  const books = [
    {
      id: 1,
      title: "JavaScript: The Good Parts",
      author: "Douglas Crockford",
      year: 2008,
      isAvailable: true,
      genre: "Programming",
    },
    {
      id: 2,
      title: "Eloquent JavaScript",
      author: "Marijn Haverbeke",
      year: 2011,
      isAvailable: false,
      genre: "Programming",
    },
    {
      id: 3,
      title: "You Don't Know JS",
      author: "Kyle Simpson",
      year: 2015,
      isAvailable: true,
      genre: "Programming",
    },
    {
      id: 4,
      title: "Clean Code",
      author: "Robert C. Martin",
      year: 2008,
      isAvailable: true,
      genre: "Software Engineering",
    },
    {
      id: 5,
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt, David Thomas",
      year: 1999,
      isAvailable: false,
      genre: "Software Engineering",
    },
  ];

  const availableBooks = books.filter((book) => book.isAvailable);
  const borrowedBooks = books.filter((book) => !book.isAvailable);

  return (
    <main
      style={{
        fontFamily: "system-ui",
        padding: 16,
        maxWidth: 720,
        margin: "0 auto",
      }}
    >
      <h1 style={{ marginBottom: 16 }}>Book Library</h1>

      <BookShelf title="Доступные книги" booksData={availableBooks} />
      <BookShelf title="Книги на руках" booksData={borrowedBooks} />
    </main>
  );
}
