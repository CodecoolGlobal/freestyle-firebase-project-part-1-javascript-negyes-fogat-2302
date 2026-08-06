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

    const normalizedAnswer = normalizeAnswer(answer);

    const isCorrect = puzzle.acceptedAnswers.some(
      (acceptedAnswer) => normalizeAnswer(acceptedAnswer) === normalizedAnswer,
    );

    if (isCorrect) {
      setPlayerState((previousState) =>
        applyDataEffects(previousState, puzzle.success.effects),
      );

      setResultMessage(puzzle.success.message);
      setIsSolved(true);
    } else {
      setPlayerState((previousState) =>
        applyDataEffects(previousState, puzzle.failure.effects),
      );

      setResultMessage(puzzle.failure.message);
      setAnswer("");
    }
  }

  function handleContinue() {
    setPlayerState((previousState) => ({
      ...previousState,

      currentLocation:
        puzzle.success.nextSectionId ?? previousState.currentLocation,
    }));
  }

  return (
    <section className="puzzle">
      <h2>Rejtvény</h2>

      <p className="puzzle-question">{puzzle.question}</p>

      {!isSolved && (
        <form className="puzzle-form" onSubmit={handleSubmit}>
          <label htmlFor={`answer-${puzzle.id}`}>Válasz</label>

          <input
            id={`answer-${puzzle.id}`}
            type="text"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Írd ide a válaszodat"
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
