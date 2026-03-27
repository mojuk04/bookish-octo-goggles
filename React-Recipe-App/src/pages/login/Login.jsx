import "./login.css";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(username);
    console.log(email);
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    const origin = location.state?.from?.pathname || "/";
    navigate(origin, { replace: true });
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="input-ctn">
        <label htmlFor=""> Name</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="input-ctn">
        <label htmlFor="">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <button>Sign up</button>
    </form>
  );
};

export default Login;
