import Menubutton from "./Menubutton";
import { GameContext } from "../Context/GameContext";
import { useContext, useEffect } from "react";
import { MAIN_URL } from "../../App";
import {
  getDatabase,
  query,
  ref,
  orderByChild,
  equalTo,
  get,
} from "firebase/database";

function Mainmenu({ setIsInGame, MAIN_URL }) {
  const { setGameState, gameData, setErrorMessage } = useContext(GameContext);
  const SAVE_URL = MAIN_URL + "saves.json";
  function startNewGame() {
    if (gameData) {
      console.log(gameData);
      const startingState = {
        skill: gameData.player.startSkill,
        stamina: gameData.player.startStamina,
        luck: gameData.player.startLuck,
        gold: gameData.player.startGold,
        inventory: [...gameData.player.startInventoryItemIds],
        currentLocation: gameData.book.startSectionId,
      };
      setGameState(startingState);
      setIsInGame(true);
      console.log(startingState);
    }
  }

  async function continueGame() {
    try {
      const response = await fetch(SAVE_URL);

      if (!response.ok) {
        throw new Error("Failed to load save data.");
      }
      const saves = await response.json();
      const saveData = Object.values(saves).find(
        (save) => save.playerId === "test",
      ).saveData;
      setGameState(saveData);
      setIsInGame(true);
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  return (
    <>
      <Menubutton text={"New adventure"} onClick={startNewGame} />
      <Menubutton text={"Continue adventure"} onClick={continueGame} />
    </>
  );
}

export default Mainmenu;
