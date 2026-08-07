import { useContext, useState } from "react";
import { GameContext } from "../../Context/GameContext";
import applyDataEffects from "../../../utils/applyDataEffects";
import "./Puzzle.css";

function Puzzle({ puzzle }) {
  const { setPlayerState } = useContext(GameContext);

  const [answer, setAnswer] = useState("");
  const [resultMessage, setResultMessage] = useState("");
  const [isSolved, setIsSolved] = useState(false);

  function normalizeAnswer(value) {
    return value.trim().toLowerCase();
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!answer.trim() || isSolved) {
      return;
    }

    const normalizedPlayerAnswer = normalizeAnswer(answer);

    const acceptedAnswers = puzzle.acceptedAnswers ?? [];

    const isCorrect = acceptedAnswers.some(
      (acceptedAnswer) =>
        normalizeAnswer(acceptedAnswer) === normalizedPlayerAnswer,
    );

    // -------------------------
    // HELYES VÁLASZ
    // -------------------------

    if (isCorrect) {
      // A jutalmat MOST adjuk oda.
      // Például: rusty-key, luck +1, gold +3 stb.
      setPlayerState((previousState) =>
        applyDataEffects(previousState, puzzle.success?.effects),
      );

      setResultMessage(puzzle.success?.message ?? "Helyes válasz!");

      setIsSolved(true);

      return;
    }

    // -------------------------
    // HELYTELEN VÁLASZ
    // -------------------------

    setPlayerState((previousState) =>
      applyDataEffects(previousState, puzzle.failure?.effects),
    );

    setResultMessage(puzzle.failure?.message ?? "Helytelen válasz.");

    setAnswer("");
  }

  // -------------------------
  // TOVÁBB HELYES VÁLASZ UTÁN
  // -------------------------

  function handleContinue() {
    setPlayerState((previousState) => {
      const completedPuzzleIds = previousState.completedPuzzleIds ?? [];

      const puzzleAlreadyCompleted = completedPuzzleIds.includes(puzzle.id);

      return {
        ...previousState,

        completedPuzzleIds: puzzleAlreadyCompleted
          ? completedPuzzleIds
          : [...completedPuzzleIds, puzzle.id],

        currentLocation:
          puzzle.success?.nextSectionId ?? previousState.currentLocation,
      };
    });
  }

  return (
    <section className="puzzle">
      <h2>Rejtvény</h2>

      <p className="puzzle-question">{puzzle.question}</p>

      {!isSolved && (
        <form className="puzzle-form" onSubmit={handleSubmit}>
          <label htmlFor={`puzzle-answer-${puzzle.id}`}>Válasz</label>

          <input
            id={`puzzle-answer-${puzzle.id}`}
            type="text"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Írd ide a válaszodat"
            autoComplete="off"
          />

          <button type="submit">Válasz elküldése</button>
        </form>
      )}

      {resultMessage && (
        <p
          className={
            isSolved
              ? "puzzle-message puzzle-message--success"
              : "puzzle-message puzzle-message--failure"
          }
        >
          {resultMessage}
        </p>
      )}

      {isSolved && (
        <button type="button" onClick={handleContinue}>
          Tovább
        </button>
      )}
    </section>
  );
}

export default Puzzle;
