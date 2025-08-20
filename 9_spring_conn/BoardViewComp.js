
function BoardViewComp(){

  
    return(
        <div>
            <div className='col-md-6 offset-md-3'>
                <h3 className='text-center'> 게시글 보고 </h3>
                <div className='card-body'>
                    <div className='row'>
                        <div className='alert alert-success'>제목</div>
                    </div>

                    <div className='row'>
                        <div className='alert alert-success'>작성자</div>
                    </div>

                    <div className='row'>
                        <div className='alert alert-success'>내용</div>
                    </div>

                    <button className='btn btn-primary' style={{marginLeft:'10px'}}>글목록으로 이동</button>
                </div>
            </div>
        </div>
    )

}

export default BoardViewComp;