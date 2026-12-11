import {useContext, useEffect, useState} from "react";
import StudentLayout from "../../layouts/StudentLayout";
import "../../styles/complaint-tracking.css";
import ComplaintContext from "../../context/ComplaintContext";

function ComplaintTracking() {
    const {complaints} = useContext(ComplaintContext);

    const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
    );

    const studentComplaints = complaints.filter(
    (complaint) => complaint.studentId === currentUser.id
    );

    const [filter, setFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const complaintsPerPage = 10;

    const filteredComplaints =
    filter === "All"
        ? studentComplaints
        : studentComplaints.filter(
            (complaint) => complaint.status === filter
        );

    const totalPages = Math.ceil(filteredComplaints.length/complaintsPerPage);

    const startIndex = (currentPage - 1)*complaintsPerPage;
    const lastIndex = startIndex + complaintsPerPage;

    const currentComplaints = filteredComplaints.slice(startIndex, lastIndex);

    useEffect(() => {setCurrentPage(1);}, [filter]);

    return (
        <StudentLayout>

                <header className="student-header">

                    <div>
                        <p className="dashboard-label">
                            COMPLAINT TRACKING
                        </p>

                        <h1>Track Your Complaints</h1>

                        <p className="dashboard-subtitle">
                            View the status and progress of your submitted complaints.
                        </p>
                    </div>

                    <div className="student-profile">

                        <div className="profile-circle">
                            A
                        </div>

                        <div>
                            <p className="profile-name">
                                Akshara
                            </p>

                            <p className="profile-role">
                                Student
                            </p>
                        </div>

                    </div>

                </header>


                {/* Filter Section */}
                <section className="tracking-top">

                    <div className="tracking-count">
                        <h2>Your Complaints</h2>
                        <p>{studentComplaints.length} complaints submitted</p>
                    </div>

                    <select className="status-filter" 
                            value={filter}
                            onChange={(event) => setFilter(event.target.value)}>
                        <option value="All">All Complaints</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Closed">Closed</option>
                    </select>

                </section>


                {/* Complaints */}
                <section className="tracking-list">

    {currentComplaints.map((complaint) => (

        <div className="tracking-card" key={complaint.id}>

            <div className="tracking-card-top">

                <div>
                    <p className="complaint-id">
                        #{complaint.id}
                    </p>

                    <h2>{complaint.issue}</h2>

                    <p className="complaint-meta">
                        {complaint.category} • {complaint.issue}
                    </p>
                </div>

                <span className={`status ${complaint.status === "Pending" 
                                            ? "pending" 
                                            : complaint.status === "In Progress" 
                                            ? "progress" 
                                            : complaint.status === "Resolved"
                                            ? "resolved"
                                            : "closed"}`}>
                    {complaint.status}
                </span>

            </div>


            <div className="tracking-details">

                <div>
                    <span>Location</span>
                    <p>{complaint.location}</p>
                </div>

                <div>
                    <span>Submitted</span>
                    <p>{complaint.date}</p>
                </div>

            </div>


            <div className="progress-wrapper">

                <div className="progress-label">
                    <span>Complaint Progress</span>
                    <span>{complaint.status}</span>
                </div>

                <div className="progress-bar">

                    <div
                        className={`progress-fill ${
                            complaint.status === "Pending"
                                ? "pending-fill"
                                : complaint.status === "In Progress"
                                ? "progress-fill-active"
                                : complaint.status === "Resolved"
                                ? "resolved-fill"
                                : "closed-fill"
                        }`}
                    ></div>

                </div>

            </div>

        </div>

    ))}

</section>

<section className="pagination">

    <button
        onClick={()=>setCurrentPage(currentPage-1)}
        disabled={currentPage === 1}
        >
            Previous
        </button>

        <span> Page {currentPage} of {totalPages} </span>

    <button
        onClick={()=>setCurrentPage(currentPage+1)}
        disabled = {currentPage === totalPages}
        >
            Next
        </button>
</section>

</StudentLayout>
    );
}

export default ComplaintTracking;