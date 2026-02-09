import { Navigate, Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedLayout = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-container">
      <header className="site-header">
        <div className="brand">
          <span className="logo" aria-hidden />
          <h1>Tracker</h1>
        </div>

        <nav className="nav-links">
          <Link to="/doubts">Doubts</Link>
          <Link to="/stats">Stats</Link>
          <button className="btn ghost" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default ProtectedLayout;
