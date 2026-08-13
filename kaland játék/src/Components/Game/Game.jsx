import { useContext } from "react";
import { GameContext } from "../../Context/GameContext";
import SectionView from "./SectionView/SectionView";
import PlayerStats from "./PlayerStats/PlayerStats";
import Puzzle from "./Puzzle/Puzzle";
import Combat from "./Combat/Combat";
import "./Game.css";
import { useNavigate } from "react-router-dom";
import SaveButton from "../SaveButton";

function Game() {
  const { gameData, playerState, setPlayerState } = useContext(GameContext);
  const navigate = useNavigate();

  function backButton() {
    navigate("/");
  }

  function restartGame() {
    setPlayerState({
      stats: {
        ...gameData.player.startingStats,
      },
      inventory: [...gameData.player.startInventoryItemIds],
      completedPuzzleIds: [],
      defeatedEnemyIds: [],
      usedChoiceIds: [],
      currentLocation: gameData.book.startSectionId,
    });
  }

  if (!gameData || !playerState?.currentLocation) {
    return <p>A játékállapot nem tölthető be.</p>;
  }
  if (playerState.stats?.stamina <= 0) {
    return (
      <main className="game">
        <section className="completed-message">
          <h1>Elestél a labirintusban</h1>
          <p>Az életerőd elfogyott. A kaland véget ért.</p>

          <button type="button" onClick={restartGame}>
            Újrakezdés
          </button>
        </section>
      </main>
    );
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
      <div className="game-toolbar">
        <button type="button" onClick={backButton}>
          Back to Main menu
        </button>
        <SaveButton />
      </div>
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
