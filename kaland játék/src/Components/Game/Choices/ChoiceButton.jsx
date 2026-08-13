import { useContext } from "react";
import { GameContext } from "../../../Context/GameContext";
import checkRequirements from "../../../utils/checkRequirements";
import applyChoiceEffects from "../../../utils/applyChoiceEffects";

function ChoiceButton({ choice }) {
  const { playerState, setPlayerState } = useContext(GameContext);

  const requirementsMet =
    !choice.requirements || checkRequirements(choice.requirements, playerState);

  const isSingleUseChoice = choice.id === "drink-potion";

  const choiceWasUsed =
    isSingleUseChoice && playerState.usedChoiceIds?.includes(choice.id);

  function handleClick() {
    if (choiceWasUsed) {
      return;
    }

    setPlayerState((previousState) => {
      const stateWithEffects = applyChoiceEffects(
        previousState,
        choice.effects ?? [],
      );

      return {
        ...stateWithEffects,
        currentLocation: choice.nextSectionId,

        usedChoiceIds: isSingleUseChoice
          ? [...(previousState.usedChoiceIds ?? []), choice.id]
          : (previousState.usedChoiceIds ?? []),
      };
    });
  }

  return (
    <button
      type="button"
      className="choice-button"
      onClick={handleClick}
      disabled={!requirementsMet || choiceWasUsed}
    >
      {choice.text}

      {!requirementsMet && (
        <span className="choice-requirement">
          A követelmények nem teljesülnek.
        </span>
      )}

      {choiceWasUsed && (
        <span className="choice-requirement">Ezt már felhasználtad.</span>
      )}
    </button>
  );
}

export default ChoiceButton;
