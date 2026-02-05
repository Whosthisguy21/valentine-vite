import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import EnterKey from "../assets/EnterKey.png"
import "../App.css";

function PressEnter() {
    const cardRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Enter") {
                navigate("/page-1");
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [navigate]);

    return (
        <div className="card" ref={cardRef}>
            <div className="emoji">
                <img src={EnterKey} style={{ width: "200px", height: "90px" }} alt="Me Waving" />
            </div>
            <h2>
                Hi Baby K!<br />
                Press the Enter Key to Continue!
            </h2>

            <div className="hint">
                Looking cute as always Baby! 🧸
            </div>
        </div>
    );
}

export default PressEnter
