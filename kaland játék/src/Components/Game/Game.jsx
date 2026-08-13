import { useContext } from "react";
import { GameContext } from "../../Context/GameContext";
import SectionView from "./SectionView/SectionView";
import PlayerStats from "./PlayerStats/PlayerStats";
import Puzzle from "./Puzzle/Puzzle";
import Combat from "./Combat/Combat";
import "./Game.css";
import { useNavigate } from "react-router-dom";

function Game() {
  const { gameData, playerState, setPlayerState } = useContext(GameContext);
  const navigate = useNavigate();

  function backButton() {
    navigate("/");
  }

  if (!gameData || !playerState?.currentLocation) {
    return <p>A játékállapot nem tölthető be.</p>;
  }

  const currentSection = gameData.sections.find(
    (section) => section.id === playerState.currentLocation,
  );

  if (!currentSection) {
    return <p>Nem található ilyen helyszín: {playerState.currentLocation}</p>;
  }

  // -------------------------
  // PUZZLE LOGIC
  // -------------------------

  const puzzleWasCompleted =
    currentSection.puzzleId &&
    playerState.completedPuzzleIds?.includes(currentSection.puzzleId);

  const currentPuzzle =
    currentSection.puzzleId && !puzzleWasCompleted
      ? gameData.puzzles.find((puzzle) => puzzle.id === currentSection.puzzleId)
      : null;

  // -------------------------
  // ENEMY / COMBAT LOGIC
  // -------------------------

  const sectionEnemy = currentSection.enemyId
    ? gameData.enemies.find((enemy) => enemy.id === currentSection.enemyId)
    : null;

  const enemyWasDefeated =
    sectionEnemy && playerState.defeatedEnemyIds?.includes(sectionEnemy.id);

  const currentEnemy = sectionEnemy && !enemyWasDefeated ? sectionEnemy : null;

  // -------------------------
  // CONTINUE AFTER DEFEATED ENEMY
  // -------------------------

  function handleContinueAfterDefeatedEnemy() {
    if (!sectionEnemy?.onDefeatNextSectionId) {
      return;
    }

    setPlayerState((previousState) => ({
      ...previousState,

      currentLocation: sectionEnemy.onDefeatNextSectionId,
    }));
  }

  function handleContinueAfterCompletedPuzzle() {
    const nextSectionId = gameData.puzzles.find(
      (puzzle) => puzzle.id === currentSection.puzzleId,
    )?.success?.nextSectionId;

    if (!nextSectionId) {
      return;
    }

    setPlayerState((previousState) => ({
      ...previousState,
      currentLocation: nextSectionId,
    }));
  }

  return (
    <main className="game">
      <button onClick={backButton}>Back to Main menu</button>
      <PlayerStats />

      <div className="game-content">
        <SectionView
          section={currentSection}
          showChoices={!currentPuzzle && !currentEnemy}
        />

        {/* Puzzle was already completed */}
        {puzzleWasCompleted && (
          <div className="completed-message">
            <p>Ezt a rejtvényt már megfejtetted.</p>
            <button type="button" onClick={handleContinueAfterCompletedPuzzle}>
              Tovább a megnyílt úton
            </button>
          </div>
        )}

        {/* Active puzzle */}
        {currentPuzzle && <Puzzle puzzle={currentPuzzle} />}

        {/* Active combat */}
        {currentEnemy && (
          <Combat
            enemy={currentEnemy}
            nextSectionId={currentEnemy.onDefeatNextSectionId}
          />
        )}

        {/* Enemy was already defeated */}
        {enemyWasDefeated && (
          <div className="defeated-enemy">
            <p className="completed-message">
              Ezt az ellenfelet már legyőzted.
            </p>

            {sectionEnemy?.onDefeatNextSectionId && (
              <button type="button" onClick={handleContinueAfterDefeatedEnemy}>
                Tovább
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default Game;
