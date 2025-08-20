import '../css/board.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
    // 🔹 입력/수정에 사용되는 상태 객체
    const [boardContent, setBoardContent] = useState({
        btitle: '',
        bname: '',
        mid: '',
        bpw: '',
        bcontent: ''
    });

    // 🔹 목록 데이터 상태
    const [viewContent, setViewContent] = useState([]);

    // 🔹 현재 수정 중인 글의 ID (null이면 신규 등록)
    const [editingId, setEditingId] = useState(null);

    // 🔹 입력 폼 상태값 변경 핸들러
    const getValue = (e) => {
        const { name, value } = e.target;
        setBoardContent({
            ...boardContent,
            [name]: value
        });
    };

    // 🔹 DB에서 전체 게시글을 가져오기
    const boardLoad = () => {
        axios.get('http://localhost:8000/api/get')
            .then((res) => {
                setViewContent(res.data); // 목록 상태 업데이트
            })
            .catch((err) => {
                console.error('데이터 불러오기 실패:', err);
            });
    };

    // 🔹 컴포넌트 처음 마운트될 때 목록 가져오기
    useEffect(() => {
        boardLoad();
    }, []);

    // 🔹 게시글 입력 (새 글 작성)
    const handleSubmit = (e) => {
        e.preventDefault(); // 기본 폼 동작 막기
        axios.post('http://localhost:8000/api/insert', boardContent)
            .then(() => {
                boardLoad(); // 목록 다시 불러오기
                // 입력값 초기화
                setBoardContent({
                    btitle: '',
                    bname: '',
                    mid: '',
                    bpw: '',
                    bcontent: ''
                });
            })
            .catch((err) => {
                console.error('게시글 추가 실패:', err);
            });
    };

    // 🔹 게시글 삭제 처리
    const handleDelete = (id) => {
        axios.delete(`http://localhost:8000/api/delete/${id}`)
            .then(() => {
                boardLoad(); // 삭제 후 목록 갱신
            })
            .catch((err) => {
                console.error('삭제 실패:', err);
            });
    };

    // 🔹 게시글 수정 버튼 클릭 시 폼에 해당 데이터 불러오기
    const handleEditLoad = (item) => {
        setBoardContent(item);       // 기존 데이터 폼에 채우기
        setEditingId(item.id);       // 수정 모드 활성화
    };

    // 🔹 게시글 수정 완료 처리
    const handleEditSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8000/api/update/${editingId}`, boardContent)
            .then(() => {
                boardLoad();         // 목록 다시 불러오기
                // 입력값 초기화
                setBoardContent({
                    btitle: '',
                    bname: '',
                    mid: '',
                    bpw: '',
                    bcontent: ''
                });
                setEditingId(null);  // 수정모드 종료
            })
            .catch((err) => {
                console.error('수정 실패:', err);
            });
    };

    // 🔹 전체 출력 (입력폼 + 목록)
    return (
        <div>
            {/* 🔸 입력/수정 폼 */}
            <form onSubmit={editingId ? handleEditSubmit : handleSubmit}>
                <table>
                    <tbody>
                        <tr>
                            <td><label>글제목</label></td>
                            <td><input type="text" name="btitle" value={boardContent.btitle} onChange={getValue} /></td>
                        </tr>
                        <tr>
                            <td><label>작성자</label></td>
                            <td><input type="text" name="bname" value={boardContent.bname} onChange={getValue} /></td>
                        </tr>
                        <tr>
                            <td><label>아이디</label></td>
                            <td><input type="text" name="mid" value={boardContent.mid} onChange={getValue} /></td>
                        </tr>
                        <tr>
                            <td><label>비밀번호</label></td>
                            <td><input type="text" name="bpw" value={boardContent.bpw} onChange={getValue} /></td>
                        </tr>
                        <tr>
                            <td><label>내용</label></td>
                            <td>
                                <textarea
                                    name="bcontent"
                                    cols="30"
                                    rows="5"
                                    value={boardContent.bcontent}
                                    onChange={getValue}
                                ></textarea>
                            </td>
                        </tr>
                        <tr>
                            <td colSpan="2">
                                <input type="submit" value={editingId ? "수정" : "입력"} />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>

            {/* 🔸 게시글 목록 */}
            <hr />
            <div className='App'> [ 목록 ] </div>
            <table>
                <tbody>
                    {
                        viewContent.map((item) => (
                            <tr className='listBox' key={item.id}>
                                <td
                                    onClick={() => handleEditLoad(item)}
                                    style={{ cursor: 'pointer', textDecoration: 'underline' }}
                                >
                                    {item.btitle}
                                </td>
                                <td>{item.bname}</td>
                                <td>
                                    <button onClick={() => handleDelete(item.id)}>삭제</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}

export default App;
