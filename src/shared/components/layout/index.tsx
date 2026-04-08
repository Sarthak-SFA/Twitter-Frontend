import { Link, Outlet, useNavigate } from "react-router-dom";
import { getLoggedInUser, logoutUser } from "../../../features/auth/queries";

export default function Layout() {
  const navigate = useNavigate();
  const loggedInUser = getLoggedInUser();

  function handleLogout(): void {
    logoutUser();
    navigate("/login");
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">

          <div className="header-title">
            <Link to="/" className="brand-center">
              <div className="brand-logo">T</div>
              <h2>TweetX</h2>
            </Link>
          </div>

          <div className="header-right">
            <nav className="app-nav">
              <Link to="/">Home</Link>
              <Link to="/search">Search</Link>
              <Link to="/tweets/add">Add Tweet</Link>

              {!loggedInUser && <Link to="/login">Login</Link>}
              {!loggedInUser && <Link to="/register">Register</Link>}

              {loggedInUser && (
                <Link to={`/profile/${loggedInUser.userName}`}>My Profile</Link>
              )}

              {loggedInUser && (
                <button className="logout-button" onClick={handleLogout}>
                  Logout
                </button>
              )}
            </nav>
          </div>

        </div>
      </header>

      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
}