import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function BoardViewComp(){

    const {seq} = useParams();

    const [board, setBoard] = useState({});

    useEffect(()=>{
        axios.get('/api/board/' + seq)
        .then(result => setBoard(result.data))
    },[])

    return(
        <div>
            <div className='col-md-6 offset-md-3'>
                <h3 className='text-center'> 게시글 보고 </h3>
                <div className='card-body'>
                    <div className='row'>
                        <div className='alert alert-success'>제목</div>
                        <div>{board.title}</div>
                    </div>

                    <div className='row'>
                        <div className='alert alert-success'>작성자</div>
                        <div>{board.writer}</div>
                    </div>

                    <div className='row'>
                        <div className='alert alert-success'>내용</div>
                        <div>{board.content}</div>
                    </div>

                    <button className='btn btn-primary' style={{marginLeft:'10px'}}>글목록으로 이동</button>
                    <button className='btn btn-danger' style={{marginLeft:'10px'}}>삭제하기</button>
                </div>
            </div>
        </div>
    )

}

export default BoardViewComp;