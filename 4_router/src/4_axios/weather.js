import axios from "axios";
import { useEffect, useState } from "react"; // 🔹 useState import 추가
import '../App.css';

const App = () => {
  // 🔹 상태 변수 선언: 온도, 날씨 설명, 습도
  const [temp, setTemp] = useState('');
  const [desc, setDesc] = useState('');
  const [humidity, setHumidity] = useState('');

  useEffect(() => {
    // 🔹 Axios를 사용한 날씨 데이터 요청
    axios.get(
      'https://api.openweathermap.org/data/2.5/weather?q=Seoul,KR&appid=1db47184ebbc18af53fd996be840d270&units=metric'
    )
    .then(result => {
      // 🔸 결과값 확인용 로그 출력
      console.log(result.data);

      // 🔹 필요한 값 추출 및 상태에 저장
      setTemp(result.data.main.temp);            // 온도
      setDesc(result.data.weather[0].main);      // 날씨 (예: Clear, Rain 등)
      setHumidity(result.data.main.humidity);    // 습도
    })
    .catch(error => {
      console.error("날씨 데이터를 불러오는 데 실패했습니다", error);
    });
  }, []); // 🔹 최초 1회 실행

  return (
    <div className="App">
      <h1>🌤️ 서울 날씨 정보</h1>
      <p><strong>현재 날씨:</strong> {desc}</p>
      <p><strong>기온:</strong> {temp} ℃</p>
      <p><strong>습도:</strong> {humidity} %</p>
    </div>
  );
};

export default App;
