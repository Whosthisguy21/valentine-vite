import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import "../App.css";
import Me from "../assets/Me.png";
import bgMusic from "../assets/HarryStyles_Aperture.mp3";
import { Link, useNavigate } from "react-router-dom";

function Home() {
    const noBtnRef = useRef(null);
    const cardRef = useRef(null);
    const hoverSoundRef = useRef(null);
    const yesSoundRef = useRef(null);
    const musicRef = useRef(null);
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

    const handleNoHover = () => {
        const noBtn = noBtnRef.current;
        const card = cardRef.current;

        hoverSoundRef.current.currentTime = 0;
        hoverSoundRef.current.play();

        const cardRect = card.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();

        const maxX = cardRect.width - btnRect.width - 10;
        const maxY = cardRect.height - btnRect.height - 10;

        noBtn.style.left = Math.random() * maxX + "px";
        noBtn.style.top = Math.random() * maxY + "px";
    };

    const handleYesClick = () => {
        yesSoundRef.current.play();

        confetti({
            particleCount: 260,
            spread: 120,
            origin: { y: 0.65 }
        });

        navigate("/yes");
    };

    return (
        <div className="card" ref={cardRef}>
            <div className="emoji">
                ❤️
                <img src={Me} style={{ width: "80px", height: "200px" }} alt="Me" />
                ❤️
            </div>
            <h2>
                Kristina Casandra Santiago,<br />
                will you be my Valentine?
            </h2>

            <div className="buttons">
                <button id="yes" onClick={handleYesClick}>
                    Yes 💖
                </button>

                <button
                    id="no"
                    ref={noBtnRef}
                    onMouseOver={handleNoHover}
                >
                    No 🙈
                </button>
            </div>

            <div className="hint">
                Click the right one, or else I'll smell your "toot, toot-toot, toot, toot" ~ ✨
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

export default Home
