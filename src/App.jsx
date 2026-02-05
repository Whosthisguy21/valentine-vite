import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import { useRef, useEffect } from "react";
import bgMusic from "./assets/HarryStyles_ApertureFinal.mp3";
import PressEnter from "./pages/PressEnter";
import Filler1 from "./pages/Filler1";
import Filler2 from "./pages/Filler2";
import Intro from "./pages/Intro";
import Home from "./pages/Home";
import Yes from "./pages/Yes";
import Final from "./pages/Final";

function App() {
  const musicRef = useRef(null);

  // Play music on first user interaction
  useEffect(() => {
    const playMusicOnInteraction = () => {
      if (musicRef.current) {
        musicRef.current.volume = 0.2;
        musicRef.current.play().catch(() => { });
        window.removeEventListener("keydown", playMusicOnInteraction);
      }
    };
    window.addEventListener("keydown", playMusicOnInteraction);
  }, []);

  return (
    <>
      {/* Background music element stays mounted across all pages */}
      <audio ref={musicRef} src={bgMusic} loop />

      {/* App routes */}
      <Routes>
        <Route path="/" element={<PressEnter />} />
        <Route path="/page-1" element={<Filler1 />} />
        <Route path="/page-2" element={<Filler2 />} />
        <Route path="/intro" element={<Intro />} />
        <Route path="/question" element={<Home />} />
        <Route path="/yes" element={<Yes />} />
        <Route path="/final" element={<Final />} />
      </Routes>
    </>
  );
}

export default App
