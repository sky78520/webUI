
// MovieDetail.js
import {useParams,Link} from 'react-router-dom';

const MovieDetail = (props) => {
    const { idx } = useParams(); // URL에서 idx 파라미터 추출

    return(
        <div>
            <h3>{props.movies[idx].title} ({props.movies[idx].year})</h3>
            {/*나머지 상세 정보도 출력*/}
            <Link to='/'>뒤로(목록보기) </Link>
        </div>
    )
}

export default MovieDetail;