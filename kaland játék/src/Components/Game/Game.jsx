import { useContext } from "react";
import { GameContext } from "../Context/GameContext";
import SectionView from "./SectionView/SectionView";
import PlayerStats from "./PlayerStats/PlayerStats";
import Puzzle from "./Puzzle/Puzzle";
import "./Game.css";

function Game() {
  const { gameData, playerState } = useContext(GameContext);

  if (!gameData || !playerState.currentLocation) {
    return <p>A játékállapot nem tölthető be.</p>;
  }

  const currentSection = gameData.sections.find(
    (section) => section.id === playerState.currentLocation,
  );

  if (!currentSection) {
    return <p>Nem található ilyen helyszín: {playerState.currentLocation}</p>;
  }

  const currentPuzzle = currentSection.puzzleId
    ? gameData.puzzles.find((puzzle) => puzzle.id === currentSection.puzzleId)
    : null;

  return (
    <main className="game">
      <PlayerStats />

      <div className="game-content">
        <SectionView section={currentSection} showChoices={!currentPuzzle} />

        {currentPuzzle && <Puzzle puzzle={currentPuzzle} />}
      </div>
    </main>
  );
}

export default Game;
