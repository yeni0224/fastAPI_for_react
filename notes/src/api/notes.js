//SQL문 1개당 함수 1개씩 필요하다
import axios from "axios";

const api = axios.create({
    baseURL:"http://127.0.0.1:8000",

    //HTTP 요청 헤더(Headers)는 클라이언트(React)
    //→ 서버(FastAPI)로 요청을 보낼 때 함께 전달되는 추가 정보
    //FastAPI는 이 헤더를 보고 요청 데이터를 JSON으로 파싱
    headers:{"Content-Type":"application/json"} //JSON 데이터를 보낸다는 의미
});

//전체 조회
export const getNotes = async () =>{
    const res = await api.get("/notes");
    return res.data;
}

//단일 조회
export const getNote = async (id) =>{
    const res = await api.get(`/notes/${id}`);
    return res.data;
}

//생성
export const createNote = async (formData) =>{
    const res = await api.post("/notes", formData,{
        headers:{"Content-Type":"multipart/form-data",}
    });
    return res.data;
}

//수정
export const updateNote = async (id, data) =>{
    const res = await api.put(`/notes/${id}`, data);
    return res.data;
}

//삭제
export const deleteNote = async (id)=>{
    const res = await api.delete(`/notes/${id}`);
}