import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = () => {
      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser);
          setUser(parsedUser);
        } catch (error) {
          console.error("Invalid user data:", error);
          localStorage.removeItem("user");
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    // Check user when Navbar loads
    loadUser();

    // Listen for login/logout
    window.addEventListener(
      "userChanged",
      loadUser
    );

    return () => {
      window.removeEventListener(
        "userChanged",
        loadUser
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");

    // Tell Navbar that user logged out
    window.dispatchEvent(
      new Event("userChanged")
    );

    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        WeCare
      </Link>

      <div className="nav-links">
        <Link to="/">
          Home
        </Link>

        <Link to="/doctors">
          Doctors
        </Link>

        <Link to="/appointment">
          Appointment
        </Link>

        {user ? (
          <>
            <Link to="/my-appointment">
              My Appointments
            </Link>

            <span className="welcome">
              Hi, {user.name}
            </span>

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;