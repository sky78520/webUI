
/* 
    컴포넌트 -클래스형
            -함수형
            `첫글자를 대문자로
            `render()필요없음
*/

import "../App.css";

function App(){

 return (
            // return 최상위 태그 1개만
            <div className='App'>
                {/* //여기 영역은 jsx 문법 영역이다*/ */}
                {/* 여기 안제 주석 */}
                <div>안녕하세요</div>
                <div>짝꿍님 오늘도 즐</div>
                <hr/>
                <img src='../logo192.png' />
            
            </div>
        );


}

export default App
