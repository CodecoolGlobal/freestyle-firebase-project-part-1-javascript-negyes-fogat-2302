import Menubutton from "./Menubutton";
import { GameContext } from "../../Context/GameContext";
import { useContext, useEffect, useState } from "react";
import { MAIN_URL } from "../../App";
import {
  getDatabase,
  query,
  ref,
  orderByChild,
  equalTo,
  get,
} from "firebase/database";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthProvider";

function Mainmenu() {
  const {isAdmin} = useAuth();
  const {
    setPlayerState,
    gameData,
    setErrorMessage,
    setLoadingState,
    MAIN_URL,
  } = useContext(GameContext);
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const SAVE_URL = `${MAIN_URL}saves.json`;

  function startNewGame() {
    if (!gameData) {
      return;
    }

    const startingState = {
      stats: {
        ...gameData.player.startingStats,
      },

      inventory: [...gameData.player.startInventoryItemIds],

      completedPuzzleIds: [],
      defeatedEnemyIds: [],

      currentLocation: gameData.book.startSectionId,
    };

    setPlayerState(startingState);
    navigate("/game");
  }

  async function continueGame() {
    try {
      const response = await fetch(SAVE_URL);

      if (!response.ok) {
        throw new Error("Failed to load save data.");
      }

      const saves = await response.json();

      if (!saves) {
        throw new Error("Nincsen mentett játék.");
      }

      const matchingSave = Object.values(saves).find(
        (save) => save.playerId === "test",
      );

      if (!matchingSave) {
        throw new Error("Nem található mentés ehhez a játékoshoz.");
      }
      setLoadingState(true);
      setPlayerState(
        {
          ...matchingSave.saveData,

          completedPuzzleIds: matchingSave.saveData.completedPuzzleIds ?? [],

          defeatedEnemyIds: matchingSave.saveData.defeatedEnemyIds ?? [],

          inventory: matchingSave.saveData.inventory ?? [],
        },
        setLoadingState(false),
      );

      navigate("/game");
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  function enterEditor() {
    navigate("/editor");
  }

<<<<<<< HEAD
  function backToLogin() {
    signOut();
    //navigate("/login");
=======
  async function backToLogin() {
    await signOut();
    navigate("/login");
>>>>>>> c4e1cde05cc3db8029a397d49464dabc77b3e985
  }

  return (
    <>
      <Menubutton text={"New adventure"} onClick={startNewGame} />
      <Menubutton text={"Continue adventure"} onClick={continueGame} />
      {isAdmin && <Menubutton text={"Enter editor"} onClick={enterEditor} />}
      <Menubutton text={"Log out"} onClick={backToLogin} />
    </>
  );
}

export default Mainmenu;
