import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function Join() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const join = async () => {

    try {

      await api.post("/join", {
        email,
        password
      });

      alert("회원가입 성공");

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("회원가입 실패");
    }
  };

  return (
    <div>

      <h1>회원가입</h1>

      <input
        type="email"
        placeholder="이메일"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="비밀번호"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={join}>
        회원가입
      </button>

    </div>
  );
}

export default Join;