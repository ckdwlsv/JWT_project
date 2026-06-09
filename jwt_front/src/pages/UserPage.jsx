import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function UserPage() {

  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {

    api.get("/user")
      .then((res) => {

        setMessage(res.data);

      })
      .catch((err) => {

        if (err.response?.status === 401) {

          alert("로그인이 필요합니다.");

          navigate("/login");

        } else if (err.response?.status === 403) {

          alert("접근 권한이 없습니다.");

          navigate("/");

        } else {

          alert("오류가 발생했습니다.");

          navigate("/");
        }
      });

  }, []);

  return (
    <div>

      <h1>USER PAGE</h1>

      <hr />

      <h3>{message}</h3>

    </div>
  );
}

export default UserPage;