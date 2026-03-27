import "./navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const username = localStorage.getItem("user");

  return (
    <nav>
      <div>Akinmojuu - Recipe App</div>
      <div className="nav-links">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="about" className="nav-link">
          About
        </NavLink>
        <NavLink to="login" className="nav-link">
          {username ? "Logout" : "Login"}
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
