import { useContext } from "react";
import { GameContext } from "../Context/GameContext";
import SectionView from "./SectionView/SectionView";
import PlayerStats from "./PlayerStats/PlayerStats";
import Puzzle from "./Puzzle/Puzzle";
import Combat from "./Combat/Combat";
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

  const enemyWasDefeated =
    currentSection.enemyId &&
    playerState.defeatedEnemyIds?.includes(currentSection.enemyId);

  const currentEnemy =
    currentSection.enemyId && !enemyWasDefeated
      ? gameData.enemies.find((enemy) => enemy.ide === currentSection.enemyId)
      : null;

  return (
    <main className="game">
      <PlayerStats />

      <div className="game-content">
        <SectionView
          section={currentSection}
          showChoices={!currentPuzzle && !currentEnemy}
        />

        {puzzleWasCompleted && (
          <p className="completed-message">Ezt a rejtvényt már megfejtetted.</p>
        )}

        {currentPuzzle && <Puzzle puzzle={currentPuzzle} />}

        {currentEnemy && (
          <Combat
            enemy={currentEnemy}
            nextSectionId={currentSection.afterCombatSectionId}
          />
        )}

        {enemyWasDefeated && (
          <p className="completed-message">Ezt az ellenfelet már legyőzted.</p>
        )}
      </div>
    </main>
  );
}
export default Game;
