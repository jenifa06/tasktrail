import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem("user")); // 👈 read stored user
  const role = userData?.user?.role; // 👈 safely get role ("Admin" or "User")

  const handleLogout = () => {
    localStorage.removeItem("user"); // clear the whole user info
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">TaskTrail</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {role === "Admin" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin">Admin Dashboard</Link>
              </li>
            )}

            {role === "User" && (
              <li className="nav-item">
                <Link className="nav-link" to="/tasks">My Tasks</Link>
              </li>
            )}

            {userData && (
              <li className="nav-item">
                <Link className="nav-link" to="/change-password">Change Password</Link>
              </li>
            )}
          </ul>

          <ul className="navbar-nav">
            {!userData ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Sign Up</Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button className="btn btn-danger ms-2" onClick={handleLogout}>Logout</button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
