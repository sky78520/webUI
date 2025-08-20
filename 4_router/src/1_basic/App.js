// 1_basic / App.js

/*
    http://localhost:3000/          <Home/>
    http://localhost:3000/first     <First/>
    http://localhost:3000/second    <Second/>

    * route : url의 매핑에 따라 다른 페이지 구성

    > npm install react-router-dom
*/
// 📦 React Router의 핵심 컴포넌트들 import
// BrowserRouter: 라우팅 기능을 웹 브라우저 기반으로 구현
// Route: 각각의 URL 경로와 컴포넌트 연결
// Routes: Route들을 묶는 컨테이너
import { BrowserRouter, Route, Routes } from 'react-router-dom';

// CSS 파일 import (전체 스타일 적용)
import '../App.css';

// 각각의 라우팅 대상 컴포넌트들 import
import First from './pages/First';     // '/first' 경로에 보여질 컴포넌트
import Home from './pages/Home';       // '/' 경로에 보여질 컴포넌트
import Second from './pages/Second';   // '/second' 경로에 보여질 컴포넌트
import Menu from './pages/Menu';       // 상단 메뉴바 컴포넌트

// ✨ App 컴포넌트 정의
const App = () => {
  return (
    // 전체 앱 영역
    <div className='App'>

      {/* 공통적으로 항상 보여지는 영역 */}
      <p>공통영역</p>

      {/* 📍 React Router 적용 시작 */}
      <BrowserRouter>

        {/* 🚪 메뉴바 컴포넌트 (페이지 상단 네비게이션) */}
        <Menu />

        {/* 📌 Routes 컴포넌트 내부에 각각의 URL 매핑 */}
        <Routes>
          {/* 홈: 기본 경로 '/' → Home 컴포넌트 보여줌 */}
          <Route path='/' element={<Home />} />

          {/* 첫 번째 페이지: '/first' → First 컴포넌트 */}
          <Route path='/first' element={<First />} />

          {/* 두 번째 페이지: '/second' → Second 컴포넌트 */}
          <Route path='/second' element={<Second />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

// App 컴포넌트를 외부에서 사용할 수 있게 export
export default App;