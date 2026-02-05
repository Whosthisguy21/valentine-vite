import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import cat from "../assets/cat.gif"
import "../App.css";

function Filler2() {
    const cardRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Enter") {
                navigate("/intro");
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
                <img src={cat} style={{ width: "200px", height: "200px" }} alt="Me Waving" />
            </div>
            <h2>
                "Why is he always up so late!"<br/>
                To answer baby, I'm a little rusty...<br/>
                But here we go —
            </h2>

            <div className="hint">
                Click Enter one more time! ➡️
            </div>
        </div>
    );
}

export default Filler2
