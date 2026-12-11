import { useEffect } from "react";
import "../styles/toast.css";

function Toast({ message, type, onClose }) {

    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className={`toast ${type}`}>
            <p>{message}</p>
            <button onClick={onClose}>×</button>
        </div>
    );
}

export default Toast;