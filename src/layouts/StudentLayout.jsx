import { Link , useNavigate, useLocation} from "react-router-dom";
import "../styles/student-dashboard.css";

function StudentLayout ({children}){

    const navigate = useNavigate();
    const location = useLocation();

    function handleLogout(){
        localStorage.removeItem("isLoggedIn");
        navigate("/login");
    }

    return(
        <div className="student-dashboard">

            <aside className="student-sidebar">

                <div className="student-brand">
                    
                    <h2> RESOLVE <span> 360 </span> </h2>

                    <p> STUDENT PORTAL </p>

                </div>

                <nav className="student-nav">

                <Link to="/student/dashboard"
                    className={`nav-item ${location.pathname === "/student/dashboard" ? "active" : ""}`}
                >
                        Dashboard
                </Link>

                <Link to="/student/submit"
                    className={`nav-item ${location.pathname === "/student/submit" ? "active" : ""}`}
                >
                    Submit New Complaint
                </Link>

                <Link to="/student/tracking" 
                className={`nav-item ${location.pathname === "/student/tracking" ? "active" : ""}`}
                >
                    Complaint Tracking
                </Link>

                </nav>

                <div className="sidebar-bottom">
                    <button className="logout-btn" onClick={handleLogout}>
                                Logout
                    </button>
                </div>

            </aside>

            <main className="student-main">
                {children}
            </main>
        </div>
    );
}

export default StudentLayout;