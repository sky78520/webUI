
// 1_basic / App.js

/*
    http://localhost:3000/          <Home/>
    http://localhost:3000/first     <First/>
    http://localhost:3000/second    <Second/>

    * route : url의 매핑에 따라 다른 페이지 구성

    > npm install react-router-dom
*/
// React 상태 관리를 위한 useState 훅과 라우팅을 위한 핵심 컴포넌트 import
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

// 공통 스타일 파일 import
import '../App.css';

// 페이지 컴포넌트들 import
import First from './pages/First';     // '/first' 경로에서 보여질 컴포넌트
import Home from './pages/Home';       // '/' 경로에서 보여질 홈 페이지
import Second from './pages/Second';   // '/second' 경로에서 보여질 두 번째 페이지
import Menu from './pages/Menu';       // 상단 내비게이션 메뉴
import Third from './pages/Third';     // 영화 목록이 전달되는 페이지
import Fourth from './pages/Fourth';   // URL 파라미터 기반 상세 페이지

// ✨ App 컴포넌트 정의
const App = () => {

  // 🎞️ 영화 데이터 상태 선언 (초기값 설정)
  // 각 항목은 제목(title)과 이미지 파일(img)을 포함한 객체로 구성
  const [data, setData] = useState([
    { title:  '영화0', img:'movie0.jpg' },
    { title:  '영화1', img:'movie1.jpg' },
    { title:  '영화2', img:'movie2.jpg' },
    { title:  '영화3', img:'movie3.jpg' },
    { title:  '영화4', img:'movie4.jpg' },
    { title:  '영화5', img:'movie5.jpg' }
  ]);

  // ⚛️ 실제 렌더링 구조 정의
  return (
    <div className='App'>
      {/* 💬 공통 영역 (모든 페이지 상단에 표시될 요소) */}
      <p>공통영역</p>

      {/* 🌐 브라우저 기반 라우터 시작 */}
      <BrowserRouter>

        {/* 🚪 메뉴 컴포넌트 렌더링 (내비게이션 링크 포함) */}
        <Menu/>

        {/* 🧭 각 URL 경로별로 매핑된 컴포넌트 설정 */}
        <Routes>
          {/* 홈 페이지 '/' */}
          <Route path='/' element={<Home />} />

          {/* 첫 번째 페이지 '/first', 문자열 prop 전달 */}
          <Route path='/first' element={<First msg='리엑트의 세계에 환영합니다' />} />

          {/* 두 번째 페이지 '/second', 문자열 prop 전달 */}
          <Route path='/second' element={<Second msg='리액트 즐기기' />} />

          {/* 세 번째 페이지 '/third', 영화 데이터 배열 전달 */}
          <Route path='/third' element={<Third datas={data} />} />

          {/* 네 번째 페이지 '/fourth/:idx/:name'
              - URL 파라미터(idx, name)를 사용함
              - 영화 데이터 전체를 props로 전달 */}
          <Route path='/fourth/:idx/:name' element={<Fourth datas={data} />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
};

// App 컴포넌트를 외부에서 사용할 수 있도록 export
export default App;

/*

기능	                         설명
useState	               영화 정보를 상태로 관리하며 컴포넌트 간 공유
BrowserRouter	           SPA 라우팅 구현 핵심
Route + Routes	           각 경로별 페이지 렌더링 지정
props 전달 (msg, datas)	    컴포넌트에 외부 데이터 전달하는 방식
params 사용 (:idx, :name)	동적 URL 기반으로 특정 영화 상세 페이지 구현 가능


*/