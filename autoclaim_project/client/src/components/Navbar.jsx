import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
    };

    const isActive = (path) => {
        return location.pathname === path ? "active" : "";
    };

    // Don't show navbar on login/register pages
    if (location.pathname === "/" || location.pathname === "/register") {
        return null;
    }

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <span className="brand-logo">AC</span>
                    <span className="brand-name">AUTOCLAIM</span>
                </div>

                <div className="navbar-menu">
                    {token && (
                        <>
                            {role === "user" && (
                                <>
                                    <Link to="/dashboard" className={`nav-link ${isActive("/dashboard")}`}>
                                        <span className="nav-icon">🏠</span>
                                        Dashboard
                                    </Link>
                                    <Link to="/upload" className={`nav-link ${isActive("/upload")}`}>
                                        <span className="nav-icon">📤</span>
                                        Submit Claim
                                    </Link>
                                </>
                            )}
                            {role === "admin" && (
                                <>
                                    <Link to="/admin" className={`nav-link ${isActive("/admin")}`}>
                                        <span className="nav-icon">👨‍💼</span>
                                        Admin Dashboard
                                    </Link>
                                    <Link to="/ai-test" className={`nav-link ${isActive("/ai-test")}`}>
                                        <span className="nav-icon">🤖</span>
                                        AI Test
                                    </Link>
                                </>
                            )}
                            <button onClick={handleLogout} className="nav-link logout-link">
                                <span className="nav-icon">🚪</span>
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
