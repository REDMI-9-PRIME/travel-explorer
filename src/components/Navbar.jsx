import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Navbar.css";

function Navbar() {
  const favorites = useSelector(
    (state) => state.favorites
  );

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">WanderWorld</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/destinations">
          Destinations
        </Link>

        <Link to="/favorites">
          Favorites ({favorites.length})
        </Link>

        {!user ? (
          <>
            <Link to="/register">
              Register
            </Link>

            <Link to="/login">
              Login
            </Link>
          </>
        ) : (
          <Link to="/logout">
            Logout
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;