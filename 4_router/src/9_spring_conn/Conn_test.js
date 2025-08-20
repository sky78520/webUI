
//Conn_test.jst
import {userEffect }from "react";
function App() {
     useEffect(()=>{
        axios.get('http://localhost:8080/api/board')
            .then(result => console.log(result.data))
    },[]);

    return(<div>확인</div>)
}

export default App;
