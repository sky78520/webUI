// 📦 라우터에서 파라미터 추출을 위한 훅 import
import { useParams } from "react-router-dom";

// 🎨 외부 스타일 파일 import (추가된 부분)
import "./Menu.css"; // 추가한 CSS 파일을 통해 UI 개선

/*
  💡 리액트 라우터 관련 주요 훅
  - useParams()        : URL 경로에서 변수값 추출
  - useSearchParams()  : ?id=3 같은 쿼리값 가져오기
  - useLocation()      : 현재 주소 및 상태 확인
  - useNavigate()      : 프로그래밍 방식으로 페이지 이동
*/

const Fourth = ({ datas }) => {
  // 🔍 URL 파라미터 추출
  const { idx, name } = useParams();

  // 📌 idx가 정수형인지 검사 (예외 처리를 위해 parseInt 적용)
  const movieIndex = parseInt(idx);

  // 📌 해당 인덱스의 영화 데이터 추출
  const movie = datas[movieIndex];

  // 📌 예외 처리: 영화 데이터가 존재하지 않을 경우
  if (!movie) {
    return <p>해당 영화 데이터를 찾을 수 없습니다 😥</p>;
  }

  return (
    <div className="movie-container">
      <h2>🎬 영화 상세 정보</h2>
      <div className="movie-card">
        {/* 🖼️ 영화 이미지 표시 */}
        <img src={`/imgs/${movie.img}`} alt={movie.title} className="movie-img" />
        <div className="movie-info">
          {/* 📌 제목 및 파라미터 정보 출력 */}
          <h3>{movie.title}</h3>
          <p><strong>URL 이름:</strong> {name}</p>
          <p><strong>인덱스:</strong> {idx}</p>

          {/* ✨ 임의 설명 추가 (데이터와 무관한 예시 설명) */}
          <p><strong>설명:</strong> 이 영화는 깊은 감동을 선사하며 관객의 마음을 사로잡습니다.</p>
        </div>
      </div>
    </div>
  );
};

export default Fourth;
