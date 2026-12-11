import{useContext} from "react";
import { Link } from "react-router-dom";
import StudentLayout from "../../layouts/StudentLayout";
import ComplaintContext from "../../context/ComplaintContext";

function StudentDashboard() {

    const {complaints} = useContext(ComplaintContext);

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    const studentComplaints = complaints.filter(
        (complaint) => complaint.studentId === currentUser.id
    );

return (

    <StudentLayout>

            <header className="student-header">

                <div>
                    <p className="dashboard-label">
                        STUDENT DASHBOARD
                    </p>

                    <h1>
                        Welcome Back 👋
                    </h1>

                    <p className="dashboard-subtitle">
                        Track and manage your complaints from one place.
                    </p>
                </div>

                <Link to = "/student/profile" className="student-profile">

                    <div className="profile-circle">
                        {currentUser.fullName?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <p className="profile-name">
                            {currentUser.fullName}
                        </p>

                        <p className="profile-role">
                            Student
                        </p>
                    </div>

                </Link>

            </header>


            {/* STATISTICS */}

            <section className="stats-grid">

                <div className="stat-card">

                    <p>
                        Total Complaints
                    </p>

                    <h2>
                        {studentComplaints.length}
                    </h2>

                </div>

                <div className="stat-card">

                    <p>
                        Pending
                    </p>

                    <h2>
                        {studentComplaints.filter( (complaint) => complaint.status === "Pending" ).length}
                    </h2>

                </div>

                <div className="stat-card">

                    <p>
                        In Progress
                    </p>

                    <h2>
                        {studentComplaints.filter( (complaint) => complaint.status === "In Progress" ).length}
                    </h2>

                </div>

                <div className="stat-card">

                    <p>
                        Resolved
                    </p>

                    <h2>
                        {studentComplaints.filter( (complaint) => complaint.status === "Resolved" ).length}
                    </h2>

                </div>

            </section>


            {/* QUICK ACTIONS */}

            <section className="dashboard-section">

                <div className="section-heading">

                    <h2>
                        Quick Actions
                    </h2>

                </div>

                <div className="quick-actions">

                    <Link to="/student/submit" className="action-card">

                        <div className="action-icon">
                            +
                        </div>

                        <div>
                            <h3>
                                Submit Complaint
                            </h3>

                            <p>
                                Report a new issue
                            </p>
                        </div>

                    </Link>


                    <Link to="/student/tracking" className="action-card">

                        <div className="action-icon">
                            →
                        </div>

                        <div>
                            <h3>
                                Track Complaint
                            </h3>

                            <p>
                                Check your complaint status
                            </p>
                        </div>

                    </Link>


                </div>

            </section>


            {/* RECENT COMPLAINTS */}

            <section className="dashboard-section">

                <div className="section-heading">

                    <h2>
                        Recent Complaints
                    </h2>

                    <Link to="/student/tracking">
                        View All
                    </Link>

                </div>


                <div className="complaints-card">

                    {studentComplaints.length === 0 ? (
                        <p className="empty-message">
                            No complaints submitted yet.
                        </p>
                    ) : (
                studentComplaints.slice(-3).reverse()
            .map((complaint) => (
            <div className="complaint-row" key={complaint.id}>

                <div>
                    <h3>
                        {complaint.issue}
                    </h3>

                    <p>
                        Complaint #{complaint.id}
                    </p>
                </div>

                <span
                    className={`status ${
                        complaint.status === "Pending"
                            ? "pending"
                            : complaint.status === "In Progress"
                            ? "progress"
                            : "resolved"
                    }`}
                >
                    {complaint.status}
                </span>

            </div>
        ))
)}

                </div>

            </section>

</StudentLayout>

);

}

export default StudentDashboard;