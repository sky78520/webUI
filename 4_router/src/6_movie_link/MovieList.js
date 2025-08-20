import axios from "axios";
import { useEffect, useState } from "react";


const MovieList = () => {
  const [isLoading, setIsLoading] = useState(true);     // ⏱️ 로딩 상태
  const [movies, setMovies] = useState([]);             // 🎬 영화 목록

  // ✅ 영화 데이터 불러오기
  const getMovies = async () => {
    try {
      const result = await axios.get('https://yts.mx/api/v2/list_movies.json');
      const movies_temp = result.data.data.movies;
      setMovies(movies_temp);
      setIsLoading(false);
    } catch (error) {
      console.error("영화 정보를 불러오는 데 실패했습니다", error);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  return (
    <div className="movie-list-container">
      <h2>📽️ 영화 목록</h2>
      {isLoading ? (
        <p>로딩중...</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie, idx) => (
            <div key={idx} className="movie-card">
              <img
                src={movie.medium_cover_image}
                alt={movie.title}
                className="movie-poster"
              />
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p><strong>개봉년도:</strong> {movie.year}</p>
                <p><strong>장르:</strong> {movie.genres?.join(', ')}</p>
                <p className="summary">
                  {movie.summary.length > 100
                    ? `${movie.summary.slice(0, 100)}...`
                    : movie.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieList;
