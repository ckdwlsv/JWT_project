import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

    try {

      const res = await api.post("/login", {
        email,
        password
      });

      const token =
        res.headers.authorization;

      localStorage.setItem(
        "token",
        token
      );

      alert("로그인 성공");

      navigate("/");

    } catch (e) {

      alert("로그인 실패");
    }
  };

  return (
    <div>

      <input
        placeholder="email"
        onChange={(e) =>
          setEmail(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="password"
        onChange={(e) =>
          setPassword(e.target.value)}
      />

      <br />

      <button onClick={login}>
        로그인
      </button>

    </div>
  );
}

export default Login;