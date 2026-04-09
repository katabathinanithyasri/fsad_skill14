import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const handleSubmit = () => {
    axios.post("http://localhost:8080/api/register", user)
      .then(() => {
        alert("Registered!");
        navigate("/");
      });
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Username" onChange={e => setUser({...user, username: e.target.value})} />
      <input placeholder="Email" onChange={e => setUser({...user, email: e.target.value})} />
      <input placeholder="Password" type="password" onChange={e => setUser({...user, password: e.target.value})} />
      <button onClick={handleSubmit}>Register</button>
    </div>
  );
}

export default Register;