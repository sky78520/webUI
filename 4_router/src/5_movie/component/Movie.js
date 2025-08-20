// 5_movie/component/Movie.js
import'../css/Movie.css'; // ✅ Movie 컴포넌트 스타일

const Movie = (props) => {

    return(
        <div className="movie">
           <div>
                {/* 영화 제목, 연도, id 출력 */}
                ({props.id}) : {props.title} ({props.year})
            </div>

            {/* 줄거리 출력 */}
            <p>{props.summary}</p>

            {/* 영화 포스터 이미지 표시 */}
            <img
                src={props.poster} // 🔸 "poster"라는 props로 이미지 URL 전달받음
                alt={props.title}  // 대체 텍스트로 영화 제목 사용
                style={{ width: '200px', borderRadius: '8px' }} // 🔹 예시 스타일
            />

            <hr />
        </div>
    );
};

export default Movie;