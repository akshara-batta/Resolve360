import { Link } from "react-router-dom";
import "../styles/login.css";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import {useState} from "react";
import Toast from "../components/Toast";

function Login() {

    function handleLogin() {

    const savedUsers =
    JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const matchedUser = savedUsers.find(
        (user) => user.email === email && user.password === password
    );

    if (matchedUser) {
        localStorage.setItem("currentUser", JSON.stringify(matchedUser));
        localStorage.setItem("isLoggedIn", "true");
        navigate("/student/dashboard");
    } 
    else {
    setToast({
    message: "Invalid email or password.",
    type: "error"
    });
    }
}

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
        const[toast, setToast] = useState(null);

    return (

        <div className="login-page">

            {toast && (
                <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(null)}
    />
)}

            <div className="brand-header">

                <img
                    src={logo}
                    className="login-logo"
                    alt="Resolve360 Logo"
                />

                <h1 className="brand-name">
                    RESOLVE<span>360</span>
                </h1>

                <p className="brand-tagline">
                    ANY ISSUE. ANYTIME. ANYWHERE.
                </p>

            </div>

            <h2 className="welcome-title">
                Welcome Back
            </h2>

            <div className="login-box">

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <button onClick={handleLogin}>
                    LOGIN
                </button>

                <p className="register-text">

                    New to Resolve360?

                    <br />

                    <Link to="/register">
                        Create an account
                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;