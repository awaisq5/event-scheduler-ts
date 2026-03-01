import { Link, useNavigate } from "react-router-dom";
import { getSessionUser, logout } from "../services/authStorage";

export default function Navbar() {
  const nav = useNavigate();
  const user = getSessionUser();

  function handleLogout() {
    logout();
    nav("/");
  }

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link className="nav__brand" to="/">
          Event Scheduler
        </Link>

        <nav className="nav__links">
          {user ? (
            <>
              <Link to="/events">Events</Link>
              <button className="btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}