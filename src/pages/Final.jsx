import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import UsFinal from "../assets/UsFinal.JPG"
import "../App.css";

function Final() {
    const cardRef = useRef(null);
    const navigate = useNavigate();

    // Floating hearts
    useEffect(() => {
        const interval = setInterval(() => {
            const heart = document.createElement("div");
            heart.className = "heart";
            heart.innerHTML = Math.random() > 0.5 ? "❤️" : "💗";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.fontSize = Math.random() * 22 + 14 + "px";
            heart.style.animationDuration = Math.random() * 3 + 4 + "s";
            heart.style.opacity = Math.random() * 0.5 + 0.4;

            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 8000);
        }, 380);

        return () => clearInterval(interval);
    }, []);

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
            <div className="image-wrap">
                <img src={UsFinal} alt="Us together" />
            </div>

            <h2>
                🧡 I Love You 💚<br/>
                So Much!
            </h2>

            <h3 className="text-start">
                - Baby KR
            </h3>
        </div>
    );
}

export default Final
