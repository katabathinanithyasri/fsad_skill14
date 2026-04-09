import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const handleLogin = () => {
    axios.post("http://localhost:8080/api/login", user)
      .then(res => {
        if (res.data) {
          localStorage.setItem("userId", res.data.id);
          navigate("/home");
        } else {
          alert("Invalid credentials");
        }
      });
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Username" onChange={e => setUser({...user, username: e.target.value})} />
      <input placeholder="Password" type="password" onChange={e => setUser({...user, password: e.target.value})} />
      <button onClick={handleLogin}>Login</button>

      <br />
      <a href="/register">New user? Register</a>
    </div>
  );
}

export default Login;