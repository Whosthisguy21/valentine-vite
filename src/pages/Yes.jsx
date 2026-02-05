import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import Us from "../assets/Us.png"
import "../App.css";

function Yes() {
    const noBtnRef = useRef(null);
    const cardRef = useRef(null);
    const hoverSoundRef = useRef(null);
    const yesSoundRef = useRef(null);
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
                navigate("/final");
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
                🧡
                <img src={Us} style={{ width: "130px", height: "200px" }} alt="Me" />
                💚
            </div>
            <h2>
                Yay Baby!<br />
                Thank you for saying Yes!
            </h2>

            <div className="hint">
                Can't wait to see you on the day AFTER the Feb 13th ✨<br />
                Press Enter one more time! ➡️
            </div>

            {/* Sounds */}
            <audio
                ref={hoverSoundRef}
                src="https://assets.mixkit.co/sfx/preview/mixkit-cartoon-voice-laugh-343.mp3"
            />
            <audio
                ref={yesSoundRef}
                src="https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3"
            />
        </div>
    );
}

export default Yes
