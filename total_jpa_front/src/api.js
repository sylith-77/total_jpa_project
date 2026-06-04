import axios from "axios";

// 다른 컴포넌트에서 사용할 공통 axios 설정하기
const api = axios.create(
  { baseURL : "http://localhost:8080/api"}
)
<<<<<<< HEAD
=======

>>>>>>> a196a080fb2c27c63b03e55700f623955f29855a
export default api;