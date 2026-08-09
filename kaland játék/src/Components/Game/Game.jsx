import { useContext } from "react";
import { GameContext } from "../Context/GameContext";
import SectionView from "./SectionView/SectionView";
import PlayerStats from "./PlayerStats/PlayerStats";
import "./Game.css";

function Game() {
  const { gameData, playerState } = useContext(GameContext);
  console.log(playerState)
  if (!gameData || !playerState.currentLocation) {
    return <p>A játékállapot nem tölthető be.</p>;
  }
  const currentSection = gameData.sections.find(
    (section) => section.id === playerState.currentLocation,
  );

  if (!currentSection) {
    return <p>Nem található ilyen helyszín: {playerState.currentLocation}</p>;
  }

  return (
    <main className="game">
      <PlayerStats />

      <SectionView section={currentSection} />
    </main>
  );
}

export default Game;
