import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("userId")) {
      navigate("/");
    }
  }, []);

  return (
    <div>
      <h2>Home Page</h2>

      <a href="/profile">Go to Profile</a>
      <br /><br />

      <button onClick={() => {
        localStorage.clear();
        navigate("/");
      }}>
        Logout
      </button>
    </div>
  );
}

export default Home;