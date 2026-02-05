import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import EnterKey from "../assets/EnterKey.png"
import "../App.css";

function Filler1() {
    const cardRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Enter") {
                navigate("/page-2");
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
                🕰️💭
            </div>
            <h2>
                I'm sorry this took so long,<br />
                and I know you've been wondering...
            </h2>

            <div className="hint">
                Click Enter to Continue! ➡️
            </div>
        </div>
    );
}

export default Filler1
