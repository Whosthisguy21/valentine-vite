import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import { useRef, useEffect } from "react";
import bgMusic from "./assets/HarryStyles_Aperture.mp3";
import Home from "./pages/Home";
import Yes from "./pages/Yes";

function App() {
  const musicRef = useRef(null);

  // Play music on first user interaction
  useEffect(() => {
    const playMusicOnInteraction = () => {
      if (musicRef.current) {
        musicRef.current.volume = 0.2;
        musicRef.current.play().catch(() => { });
        window.removeEventListener("click", playMusicOnInteraction);
      }
    };
    window.addEventListener("click", playMusicOnInteraction);
  }, []);

  return (
    <>
      {/* Background music element stays mounted across all pages */}
      <audio ref={musicRef} src={bgMusic} loop />

      {/* App routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/yes" element={<Yes />} />
      </Routes>
    </>
  );
}

export default App
