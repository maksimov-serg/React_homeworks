import { useState } from "react";

const ratingList = [
  "https://www.clipartmax.com/png/small/297-2970338_rating-2-out-of-5-gold-stars.png", // Плохо
  "https://www.clipartmax.com/png/small/73-731815_stars-clipart-2-5-star-rating.png", // Приемлемо
  "https://www.clipartmax.com/png/small/67-676956_out-of-3-out-of-5-star-rating.png", // Хорошо
  "https://www.clipartmax.com/png/small/67-676956_out-of-3-out-of-5-star-rating.png", // Отлично (повтор, так как ссылка оказадась битой)
];

export default function Rating() {
  const [ratingValue, setRatingValue] = useState(0);

  return (
    <div
      style={{
        padding: 16,
        border: "1px solid #ddd",
        borderRadius: 12,
        width: "fit-content",
      }}
    >
      <h2 style={{ marginTop: 0 }}>Rating</h2>

      <img
        src={ratingList[ratingValue]}
        alt="rating"
        style={{ width: 220, display: "block", marginBottom: 12 }}
      />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => setRatingValue(0)} style={btnStyle}>
          Плохо
        </button>
        <button onClick={() => setRatingValue(1)} style={btnStyle}>
          Приемлемо
        </button>
        <button onClick={() => setRatingValue(2)} style={btnStyle}>
          Хорошо
        </button>
        <button onClick={() => setRatingValue(3)} style={btnStyle}>
          Отлично
        </button>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "8px 12px",
  fontSize: 16,
  cursor: "pointer",
  borderRadius: 10,
  border: "1px solid #ccc",
};
