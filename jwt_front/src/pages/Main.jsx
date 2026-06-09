import { Link, useNavigate } from "react-router-dom";

function Main() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {

    localStorage.removeItem("token");

    alert("로그아웃 완료");

    navigate("/");

    window.location.reload();
  };

  return (
    <div>

      <h1>JWT 프로젝트</h1>

      <hr />

      {
        token ? (
          <>
            <h3>로그인 상태</h3>

            <ul>
              <li>
                <button onClick={logout}>
                  로그아웃
                </button>
              </li>
            </ul>
          </>
        ) : (
          <>
            <h3>비로그인 상태</h3>

            <ul>
              <li>
                <Link to="/join">
                  회원가입
                </Link>
              </li>

              <li>
                <Link to="/login">
                  로그인
                </Link>
              </li>
            </ul>
          </>
        )
      }

      <hr />

      <h3>권한 테스트</h3>

      <ul>
        <li>
          <Link to="/user">
            USER 페이지
          </Link>
        </li>

        <li>
          <Link to="/admin">
            ADMIN 페이지
          </Link>
        </li>
      </ul>

    </div>
  );
}

export default Main;