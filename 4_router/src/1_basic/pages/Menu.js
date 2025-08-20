// 📦 React Router에서 페이지 이동을 위한 Link 컴포넌트를 import
import { Link } from "react-router-dom";

// 🎨 CSS-in-JS 방식의 스타일 객체 선언
const styles = {
  // 전체 메뉴 바 스타일 지정
  navStyles: {
    color: 'red', // 텍스트 색상
    backgroundColor: 'yellow', // 배경색
    border: '2px dashed blue' // 파란색 점선 테두리
  },

  // 각 링크 항목에 대한 스타일 지정
  lineStyles: {
    display: 'inline', // 항목을 가로로 나열
    padding: '20px' // 링크 간 간격 확보
  }
};

// 🍱 Menu 컴포넌트 정의
const Menu = () => {
  return (
    // 전체 메뉴 바 영역: navStyles 적용
    <div style={styles.navStyles}>
      <ul>
        {/* 홈 링크 항목 */}
        <li style={styles.lineStyles}>
          {/* '/' 경로로 이동 */}
          <Link to='/'>홈</Link>
        </li>

        {/* 첫번째 페이지 링크 항목 */}
        <li style={styles.lineStyles}>
          {/* '/first' 경로로 이동 */}
          <Link to='/first'> 첫번째 </Link>
        </li>

        {/* 두번째 페이지 링크 항목 */}
        <li style={styles.lineStyles}>
          {/* '/second' 경로로 이동 */}
          <Link to='/second'> 두번째 </Link>
        </li>
      </ul>
    </div>
  );
};

// 📤 다른 파일에서도 사용할 수 있도록 컴포넌트 export
export default Menu;


