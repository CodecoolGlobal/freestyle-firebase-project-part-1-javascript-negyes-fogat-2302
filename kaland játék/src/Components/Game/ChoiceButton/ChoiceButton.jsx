import { useContext } from "react";
import { GameContext } from "../../Context/GameContext";
import checkRequirements from "../../../utils/checkRequirements";
import applyChoiceEffects from "../../../utils/applyChoiceEffects";

function ChoiceButton({ choice }) {
  const { setPlayerState, playerState } = useContext(GameContext);

  function handleClick(choice) {
    setPlayerState((prev) => {
      return {
        ...applyChoiceEffects(playerState, choice.effects),
        currentLocation: choice.nextSectionId,
      };
    });
  }
  return (
    <button className="choice-button" onClick={handleClick}>
      {choice.text}
    </button>
  );
}
