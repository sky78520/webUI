import '../App.css';
import { useEffect, useState } from 'react'; // ✅ useState 추가 import

function App() {

  // 날씨 정보 상태 변수 선언
  const [temp, setTemp] = useState('');       // 온도
  const [desc, setDesc] = useState('');       // 날씨 상태 (예: Clear, Clouds)
  const [humidity, setHumidity] = useState(''); // 습도

  useEffect(() => {
    // ✅ OpenWeather API 호출 (도시: 런던)
    fetch('http://api.openweathermap.org/data/2.5/weather?q=Seoul,KR&appid=1db47184ebbc18af53fd996be840d270p.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric')
      .then(result => result.json())
      .then(jsonresult => {
        // ✅ 응답 결과 출력 (개발 중 확인용)
        console.log(jsonresult.weather[0].main);       // 예: "Clouds"
        console.log(jsonresult.main.temp);             // 온도 값
        console.log(jsonresult.main.humidity);         // 습도 값

        // ✅ 상태 변수에 응답 데이터 저장
        setTemp(jsonresult.main.temp);
        setDesc(jsonresult.weather[0].main);
        setHumidity(jsonresult.main.humidity);
      })
      .catch(error => {
        console.error("날씨 정보를 가져오는데 실패했습니다.", error);
      });
  }, []); // 컴포넌트가 처음 마운트될 때 실행됨

  return (
    <div className="App">
      {/* 앱 제목 */}
      <h1>🌤️ Weather App</h1>

      {/* 날씨 데이터 표시 */}
      <p><strong>지역:</strong> London</p>
      <p><strong>날씨:</strong> {desc}</p>
      <p><strong>기온:</strong> {temp} ℃</p>
      <p><strong>습도:</strong> {humidity}%</p>
    </div>
  );
}

export default App;
