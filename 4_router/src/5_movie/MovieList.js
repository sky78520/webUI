import axios from "axios";
import { useEffect, useState } from "react";
import Movie from "./component/Movie"; // ✅ 사용자 정의 Movie 컴포넌트

const MovieList = () => {
  // ⏱️ 로딩 상태
  const [isLoading, setIsLoading] = useState(true);
  // 🎬 영화 목록 상태
  const [movies, setMovies] = useState([]);

  // ✅ 영화 목록 가져오기
  const getMovies = async () => {
    try {
      const result = await axios.get('https://yts.mx/api/v2/list_movies.json');
      const movies_temp = result.data.data.movies; // ✅ 수정: 소문자 'movies'
      setMovies(movies_temp); // 영화 목록 저장
      setIsLoading(false); // 로딩 종료
    } catch (error) {
      console.error("영화 정보를 불러오는 데 실패했습니다", error);
    }
  };

  // ✅ 컴포넌트 마운트 시 getMovies 한 번 실행
  useEffect(() => {
    getMovies();
  }, []);

  return (
    <div>
      {/* ⏳ 로딩 상태일 때 텍스트 출력 */}
      {isLoading ? (
        <p>로딩중....</p>
      ) : (
        // ✅ 영화 리스트 렌더링 (Movie 컴포넌트로)
        movies.map(movie => (
          <Movie
            key={movie.id}
            id={movie.id}
            title={movie.title}
            year={movie.year}
            rating={movie.rating}
            runtime={movie.runtime}
            genres={movie.genres}
            summary={movie.summary}
            poster={movie.medium_cover_image} // ✅ Movie에서 poster prop으로 받기
          />
        ))
      )}
    </div>
  );
};

export default MovieList;
