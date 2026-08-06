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

function Mainmenu({ setIsInGame, MAIN_URL, setIsEditing }) {
  const { setPlayerState, gameData, setErrorMessage } = useContext(GameContext);
  const SAVE_URL = MAIN_URL + "saves.json";
  function startNewGame() {
    if (gameData) {
      const startingState = {
        stats: gameData.player.startingStats,
        inventory: [...gameData.player.startInventoryItemIds],
        currentLocation: gameData.book.startSectionId,
      };
      setPlayerState(startingState);
      setIsInGame(true);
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
      setPlayerState(saveData);
      setIsInGame(true);
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  function enterEditor(){
    setIsEditing(true);
  }

  return (
    <>
      <Menubutton text={"New adventure"} onClick={startNewGame} />
      <Menubutton text={"Continue adventure"} onClick={continueGame} />
      <Menubutton text={"Enter editor"} onClick={enterEditor} />
    </>
  );
}

export default Mainmenu;
