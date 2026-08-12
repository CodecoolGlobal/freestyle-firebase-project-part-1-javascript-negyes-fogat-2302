import { useContext } from "react";
import { GameContext } from "../../../Context/GameContext";
import checkRequirements from "../../../utils/checkRequirements";
import applyChoiceEffects from "../../../utils/applyChoiceEffects";

function ChoiceButton({ choice }) {
  const { playerState, setPlayerState } = useContext(GameContext);

  const requirementsMet =
    !choice.requirements || checkRequirements(choice.requirements, playerState);

  function handleClick() {
    setPlayerState((prev) => {
      if (choice.effects) {
        return {
          ...applyChoiceEffects(prev, choice.effects),
          currentLocation: choice.nextSectionId,
        };
      } else {
        return { ...prev, currentLocation: choice.nextSectionId };
      }
    });
  }

  return (
    <button
      type="button"
      className="choice-button"
      onClick={handleClick}
      disabled={!requirementsMet}
    >
      {choice.text}

      {!requirementsMet && (
        <span className="choice-requirement">
          A követelmények nem teljesülnek.
        </span>
      )}
    </button>
  );
}

export default ChoiceButton;
