import React from "react";
import Intro from "./chapters/Intro.jsx";
import PhaseOne from "./chapters/PhaseOne.jsx";
import PhaseTwo from "./chapters/PhaseTwo.jsx";
import PhaseThree from "./chapters/PhaseThree.jsx";
import PhaseFour from "./chapters/PhaseFour.jsx";
import PhaseFive from "./chapters/PhaseFive.jsx";
import Epilogue from "./chapters/Epilogue.jsx";
import BirthdaySurprise from "./components/BirthdaySurprise.jsx";
import "./index.css";

function App() {
  return (
    <div className="app-root">
      <Intro />
      <PhaseOne />
      <PhaseTwo />
      <PhaseThree />
      <PhaseFour />
      <PhaseFive />
      <BirthdaySurprise />
      <Epilogue onShowBirthday={() => setBirthdayActive(true)} />
    </div>
  );
}


export default App;