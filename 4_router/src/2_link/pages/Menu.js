// 📦 React Router에서 페이지 간 이동을 위한 Link 컴포넌트 import
import { Link } from "react-router-dom";

// 🎨 인라인 스타일 객체 정의 (CSS-in-JS 방식)
const styles = {
  // 🚩 전체 메뉴 영역의 스타일
  navStyles: {
    color: 'red',                // 텍스트 색상: 빨강
    backgroundColor: 'yellow',  // 배경색: 노랑
    border: '2px dashed blue'   // 테두리: 파란색 점선
  },

  // 🎯 각 링크(li)의 스타일 정의
  lineStyles: {
    display: 'inline', // li 항목들을 가로로 나열
    padding: '20px'    // 각 항목에 여백 추가
  }
}

// 🧭 메뉴 컴포넌트 정의
const Menu = () => {
  return (
    // 🔲 전체 메뉴 박스에 스타일 적용
    <div style={styles.navStyles}>
      <ul>
        {/* ▶️ 홈 링크 ("/" 경로로 이동) */}
        <li style={styles.lineStyles}>
          <Link to='/'>홈</Link>
        </li>

        {/* ▶️ 첫 번째 페이지 링크 */}
        <li style={styles.lineStyles}>
          <Link to='/first'>첫번째</Link>
        </li>

        {/* ▶️ 두 번째 페이지 링크 */}
        <li style={styles.lineStyles}>
          <Link to='/second'>두번째</Link>
        </li>

        {/* ▶️ 세 번째 페이지 링크 */}
        <li style={styles.lineStyles}>
          <Link to='/third'>세번째</Link>
        </li>
      </ul>
    </div>
  );
}

// 💡 외부에서 해당 컴포넌트를 사용할 수 있도록 export
export default Menu;
