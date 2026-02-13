import { useEffect, useState } from "react";
import axios from "axios";

const DOG_URL = "https://dog.ceo/api/breeds/image/random";

export default function DogGallery() {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(false); // загрузка при первом старте/общая
  const [isAdding, setIsAdding] = useState(false); // загрузка кнопки "Добавить"
  const [isRefreshing, setIsRefreshing] = useState(false); // загрузка кнопки "Обновить"
  const [error, setError] = useState("");

  const fetchOneDog = async () => {
    const res = await axios.get(DOG_URL);
    return res.data.message;
  };

  const fetchManyDogs = async (count) => {
    const requests = Array.from({ length: count }, () => fetchOneDog());
    return Promise.all(requests);
  };

  // первая загрузка (3 собаки)
  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      setError("");
      try {
        const urls = await fetchManyDogs(3);
        setPhotos(urls);
      } catch (e) {
        setError("Не удалось загрузить собак. Попробуйте позже.");
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, []);

  // +1 собака
  const handleAddDog = async () => {
    setIsAdding(true);
    setError("");
    try {
      const url = await fetchOneDog();
      setPhotos((prev) => [...prev, url]);
    } catch (e) {
      setError("Не удалось добавить собаку.");
    } finally {
      setIsAdding(false);
    }
  };

  // заменить все (на столько же, сколько было)
  const handleRefreshAll = async () => {
    setIsRefreshing(true);
    setError("");
    try {
      const count = photos.length === 0 ? 3 : photos.length; // если пусто — обновляется на 3
      const urls = await fetchManyDogs(count);
      setPhotos(urls);
    } catch (e) {
      setError("Не удалось обновить галерею.");
    } finally {
      setIsRefreshing(false);
    }
  };

  // очистить все
  const handleClearAll = () => {
    setPhotos([]);
    setError("");
  };

  return (
    <section
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: 16,
        fontFamily: "system-ui",
      }}
    >
      <h1 style={{ marginTop: 0 }}>Dog Gallery</h1>

      <p style={{ margin: "6px 0 14px" }}>
        <b>Загружено собак:</b> {photos.length}
      </p>

      <div
        style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 14 }}
      >
        <button
          onClick={handleAddDog}
          disabled={isAdding || isLoading || isRefreshing}
          style={btnStyle}
        >
          {isAdding ? "Добавляю..." : "Добавить собаку"}
        </button>

        <button
          onClick={handleRefreshAll}
          disabled={isRefreshing || isLoading || isAdding}
          style={btnStyle}
        >
          {isRefreshing ? "Обновляю..." : "Обновить всё"}
        </button>

        <button
          onClick={handleClearAll}
          disabled={photos.length === 0}
          style={btnStyle}
        >
          Очистить все
        </button>
      </div>

      {}
      {isLoading && <p style={{ margin: "10px 0" }}>Загрузка...</p>}

      {error && (
        <p style={{ margin: "10px 0", color: "crimson", fontWeight: 600 }}>
          {error}
        </p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        {photos.map((url, index) => (
          <div
            key={`${url}-${index}`}
            style={{
              border: "1px solid #ddd",
              borderRadius: 12,
              overflow: "hidden",
              background: "#fff",
            }}
          >
            <img
              src={url}
              alt={`Dog ${index + 1}`}
              style={{
                width: "100%",
                height: 200,
                objectFit: "cover",
                display: "block",
              }}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

const btnStyle = {
  padding: "10px 14px",
  borderRadius: 10,
  border: "1px solid #ccc",
  background: "white",
  cursor: "pointer",
  fontWeight: 600,
};
