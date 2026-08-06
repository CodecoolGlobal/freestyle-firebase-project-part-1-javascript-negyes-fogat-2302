import { useContext } from "react";
import { GameContext } from "../Context/GameContext";
import SectionView from "./SectionView/SectionView";
import PlayerStats from "./PlayerStats/PlayerStats";
import Puzzle from "./Puzzle/Puzzle";
import "./Game.css";

function Game() {
  const { gameData, playerState } = useContext(GameContext);
  console.log(playerState);

  if (!gameData || !playerState.currentLocation) {
    return <p>A játékállapot nem tölthető be.</p>;
  }

  const currentSection = gameData.sections.find(
    (section) => section.id === playerState.currentLocation,
  );

  if (!currentSection) {
    return <p>Nem található ilyen helyszín: {playerState.currentLocation}</p>;
  }

  const puzzleWasCompleted =
    currentSection.puzzleId &&
    playerState.completedPuzzleIds?.includes(currentSection.puzzleId);

  const currentPuzzle =
    currentSection.puzzleId && !puzzleWasCompleted
      ? gameData.puzzles.find((puzzle) => puzzle.id === currentSection.puzzleId)
      : null;

  return (
    <main className="game">
      <PlayerStats />

      <div className="game-content">
        <SectionView section={currentSection} showChoices={!currentPuzzle} />

        {puzzleWasCompleted && (
          <p className="completed-message">Ezt a rejtvényt már megfejtetted.</p>
        )}

        {currentPuzzle && <Puzzle puzzle={currentPuzzle} />}
      </div>
    </main>
  );
}

export default Game;
