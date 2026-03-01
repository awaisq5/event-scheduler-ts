import { Link } from "react-router-dom";
import { getSessionUser } from "../services/authStorage";

export default function Home() {
  const user = getSessionUser();

  return (
    <section>
      <h2>Welcome</h2>
      <p className="muted">Create events, view details, and manage your schedule.</p>

      {user ? (
        <Link className="btn" to="/events">
          Go to Events
        </Link>
      ) : (
        <div className="row">
          <Link className="btn" to="/login">
            Login
          </Link>
          <Link className="btn" to="/signup">
            Sign up
          </Link>
        </div>
      )}
    </section>
  );
}