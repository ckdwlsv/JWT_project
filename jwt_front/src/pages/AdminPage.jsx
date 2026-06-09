import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function AdminPage() {

  const [data, setData] = useState("");

  const navigate = useNavigate();

  useEffect(() => {

    api.get("/admin")
      .then((res) => {
        setData(res.data);
      })
      .catch(() => {

        alert("관리자만 접근 가능합니다.");

        navigate("/");
      });

  }, []);

  return (
    <h1>{data}</h1>
  );
}

export default AdminPage;