import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";



function BoardInsertComp () {

    // 사용자 입력값을 저장할 변수 선언
    const [title,   setTitle] = useState('');
    const [writer,  setWriter] = useState('');
    const [content, setContent] = useState('');

    const navigate = useNavigate();

    const cancleBtnHandler = function(){
        navigate('/')  
        //navigate(-1) // history.back() -> [뒤로가기] 버튼
    }

    const saveBtnHandle = function(evt){
        evt.preventDefault(); // submit 이벤트가 발생했을 때 페이지가 새로고침 되는 것을 방지
        // 입력값을 서버로 전송하는 로직 작성
        alert(title+"/" + writer+  "/" + content)  ;
        let board ={
            title: title,
            writer: writer,
            content: content
        }
        //왼쪽에 있는 주소로 post 요청을 보내서 데이터를 저장
        //오른쪽의 이름은 위에 state로 선언한 변수와 일치해야 함
        axios.post('/api/board/write',null, {paramd: board});
        // 서버로부터 응답이 오면 목록으로 이동
    }

    return (
        <div>
            <div className = "container">
                <div className = "row">
                    <div className = "card col-md-6 offset-md-3 offset-md-3">
                        <h3 className="text-center">새글을 작성해주세요</h3>
                        <div className = "card-body">
                            <form>
                                <div className = "form-group">
                                    <label> 제목 </label>
                                    <input type="text" placeholder="title" name="title" 
                                                className="form-control" 
                                                value={title} onChange={(evt)=>{setTitle(evt.target.value)}}
                                                /></div>
                                <div className = "form-group">
                                    <label> 작성자 </label>
                                    <input type="text" placeholder="writer" name="writer" 
                                                className="form-control" 
                                                value={writer} onChange={(evt)=>{setWriter(evt.target.value)}}
                                                /></div>
                                <div className = "form-group">
                                    <label> 내용  </label>
                                    <textarea placeholder="content" name="content" className="form-control" 
                                                value={content} onChange={(evt)=>{setContent(evt.target.value)}}
                                                /></div>
                                <div className = "form-group">
                                    <button className="btn btn-success" 
                                            onClick={saveBtnHandle}
                                            >저장하기</button>
                                    <button className="btn btn-danger" 
                                            onClick={cancleBtnHandler}
                                            style={{marginLeft:"10px"}}>취소하기</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default BoardInsertComp;