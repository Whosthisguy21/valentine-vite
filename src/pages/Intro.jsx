import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import MeWave from "../assets/MeWave.png"
import "../App.css";

function Intro() {
    const noBtnRef = useRef(null);
    const cardRef = useRef(null);
    const navigate = useNavigate();

    const handleNoClick = () => {
        alert(`Wait Mommas!
I think you clicked the wrong button!
Run it back.`)
    };

    const handleYesClick = () => {
        navigate("/question");
    };

    return (
        <div className="card" ref={cardRef}>
            <div className="emoji">
                <img src={MeWave} style={{ width: "115px", height: "200px" }} alt="Me Waving" />
            </div>
            <h2>
                Roses are Red 🌹,<br />
                Toot-toot💨 and<br />
                Feet Paste 🦶🏽 doesn't really rhyme...<br />
                Can I ask you a question?
            </h2>

            <div className="buttons">
                <button id="yes" onClick={handleYesClick}>
                    Yes 💖
                </button>

                <button id="no" onClick={handleNoClick}>
                    No 🙈
                </button>
            </div>

            <div className="hint">
                Sorry for the wait baby ✨
            </div>
        </div>
    );
}

export default Intro
