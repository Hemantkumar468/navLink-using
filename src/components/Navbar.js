import { NavLink, Outlet } from "react-router-dom";

const activeLinkStyle = ({ isActive }) =>
  isActive
    ? {
        border: "2px solid #fff",
        backgroundColor: "#e1d1f976"
      }
    : undefined;

export const Navbar = () => {
  return (
    <div>
      <div className="navbar">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3176/3176363.png"
          alt="logo"
          onClick={() => window.location.replace("/")}
        />

        <nav>
          {/* use NavLink inplace of Link to set the style to the active links */}
          <NavLink to="/" end style={activeLinkStyle}>
            Home
          </NavLink>
          <NavLink to="/list" style={activeLinkStyle}>
            List
          </NavLink>
          <NavLink to="/contact" style={activeLinkStyle}>
            Contact
          </NavLink>
        </nav>
      </div>
      <Outlet />
    </div>
  );
};
