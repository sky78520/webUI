
import { useEffect, useState } from "react";

const MovieList = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    // ✅ YTS 프록시 API 호출
    fetch("https://yts.mx/api/v2/list_movies.json")
      .then(res => res.json())
      .then(data => {
        const movieData = data.data.movies.map(movie => ({
          id: movie.id,
          title: movie.title,
          image: movie.medium_cover_image
        }));
        setMovies(movieData);
      })
      .catch(err => console.error("YTS API 오류:", err));
  }, []);

  return (
    <div>
      <h3>🎬 영화 목록</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {movies.map((movie) => (
          <div key={movie.id} style={{ textAlign: "center", border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
            <h4>{movie.title}</h4>
            <img src={movie.image} alt={movie.title} style={{ width: "150px", borderRadius: "6px" }} />
            <p>ID: {movie.id}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
