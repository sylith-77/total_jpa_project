import "./App.css";
import Table from "react-bootstrap/Table";
<<<<<<< HEAD
import Pagination from "react-bootstrap/Pagination";
=======
>>>>>>> a196a080fb2c27c63b03e55700f623955f29855a
import api from "./api";
import { useEffect, useState } from "react";

function App() {
  // 데이터 가져와서 사용할 state
  const [users, setUsers] = useState([]);

<<<<<<< HEAD
  // 현재 페이지 번호 스테이트
  const [page, setPage] = useState(0);
  // 전체 페이지 수를 저장 스테이트
  const [totalPages, setTotalPages] = useState(0);

  const [pageCount, setPagecount] = useState(10);

=======
>>>>>>> a196a080fb2c27c63b03e55700f623955f29855a
  // 처음 페이지가 로딩되면 DB에서 api 요청하기
  // localhost:8080/api
  useEffect(() => {
    api
<<<<<<< HEAD
      .get(`/getPage?page=${page}&size=${pageCount}`)
      .then((res) => {
        console.log(res.data);
        setUsers(res.data.content);
        // 전체 페이지 할당
        setTotalPages(res.data.totalPages);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [page]); // page 값이 바뀔 때 마다 실행

  // 한 화면에 10개 페이지씩 보여주기 처리
  // 0 ~ 9 페이지 => 0그룹 ( 1 .... 10)
  // 10 ~ 19 페이지 => 1그룹 (11 .... 20)
  // 마지막 그룹 : 마지막 페이지와 전체 페이지 수 중 작은 값 선택
  const pageGroup = Math.floor(page / pageCount);
  const startPage = pageGroup * pageCount;
  const endPage = Math.min(startPage + pageCount, totalPages);
  console.log("pageGrouop : " , pageCount)
  console.log("startPage : " , startPage)

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-primary">User 목록</h1>
        <p className="text-secondary">
          Spring Boot + React + JPA Sample Project
        </p>
      </div>

=======
    .get("/getPage?page=1&size=5")
    .then((res) => {
      console.log(res)
    }
    )
    .catch((err) => {
      console.log(err)
    })
  }, []) // 1번만 실행

  return (
    <div>
      <h1>User 목록</h1>
>>>>>>> a196a080fb2c27c63b03e55700f623955f29855a
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
<<<<<<< HEAD
            <th> Name</th>
=======
            <th>Name</th>
>>>>>>> a196a080fb2c27c63b03e55700f623955f29855a
            <th>email</th>
            <th>LikeColor</th>
            <th>생성일</th>
            <th>수정일</th>
          </tr>
        </thead>
        <tbody>
<<<<<<< HEAD
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.likeColor}</td>
                <td>{new Date(user.createdAt).toLocaleDateString("ko-KR")}</td>
                <td>{new Date(user.updatedAt).toLocaleDateString("ko-KR")}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
      {/* 페이지 네이션 시작 */}
      <div className="d-flex justify-content-center mt-4">
        <Pagination>
          <Pagination.First
            // page = 0 이면 disabled = true
            disabled={page == 0}
            onClick={() => {
              if (page > 0) setPage(0);
            }}
          />
          <Pagination.Prev 
            disabled = {page == 0}
            onClick={() => {
              if(page > 0) setPage(page - 1)
            }}
          />
          {[...Array(endPage - startPage)].map((_, index) => {
            const pageNumber = startPage + index;
            return (
              <Pagination.Item
                key={pageNumber}
                active={page == pageNumber}
                onClick={() => setPage(pageNumber)}
              >
                {pageNumber + 1}
                {/* 페이지 번호를 클릭하면 현재 index => page */}
              </Pagination.Item>
            );
          })}
          <Pagination.Next
            disabled = {page == (totalPages-1)}
            onClick={() => {
              if(page < totalPages - 1) setPage(page + 1)
            }}
          />
          <Pagination.Last
          disabled = {page == (totalPages - 1)}
          onClick={() => {
            if(page < totalPages - 1) setPage(totalPages-1);
          }}
          />
        </Pagination>
      </div>
      {/* 페이지 네이션 종료 */}
=======
          <tr>
            <td>1</td>
            <td>Mark</td>
            <td>a@b.c</td>
            <td>색깔</td>
            <td>yyyy-mm-dd</td>
            <td>yyyy-mm-dd</td>
          </tr>
        </tbody>
      </Table>
>>>>>>> a196a080fb2c27c63b03e55700f623955f29855a
    </div>
  );
}

export default App;
