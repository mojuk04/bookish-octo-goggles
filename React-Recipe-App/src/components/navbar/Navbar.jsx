import "./navbar.css";
import { Link, NavLink } from "react-router-dom";
const Navbar = () => {

  const setUser = () => {
    localStorage.removeItem("user");
  };
  const user = localStorage.getItem("user");
  return (
    <nav>
      <div className="navigation">
        <div>My Recipe App</div>
        <div className="nav-links">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
          <NavLink onClick={setUser} to="/login" className="nav-link">
            {user ? " Logout " : "Login"}
          </NavLink>
        </div>
        {/* <div className="burger-menu">&#9776;</div> */}
      </div>
    </nav>
  );
};

export default Navbar;
