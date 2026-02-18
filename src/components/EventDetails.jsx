export default function EventDetails({ title, date, location }) {
  return (
    <>
      <h1 className="pageTitle">{title}</h1>
      <p className="text">{date}</p>
      <p className="text">{location}</p>
    </>
  );
}
