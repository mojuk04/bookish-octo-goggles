import { useState } from "react";
import "./login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("email", JSON.stringify(email));
    setUser("");
    setEmail("");
    navigate(-1);
  };

  return (
    <section className="login-section">
      <form className="login-form" onSubmit={handleSubmit}>
        Login to your account to continue using the App
        <div>
          <label htmlFor="name">
            <input
              type="text"
              id="name"
              placeholder="John Doe"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label htmlFor="email">
            <input
              type="email"
              id="email"
              placeholder="johndoe1234@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </div>
        <button type="submit">Login</button>
      </form>
    </section>
  );
};

export default Login;
