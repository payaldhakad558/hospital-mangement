import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  const login = async () => {
    const res = await axios.post("http://localhost:5000/login", {
      email: "dr@gmail.com",
      password: "123",
      role: "doctor"
    });
    localStorage.setItem("user", JSON.stringify(res.data));
    nav("/dashboard");
  };

  return (
    <div className="container col-md-4 mt-5">
      <h3>Login</h3>
      <button className="btn btn-primary w-100" onClick={login}>
        Login
      </button>
    </div>
  );
}
