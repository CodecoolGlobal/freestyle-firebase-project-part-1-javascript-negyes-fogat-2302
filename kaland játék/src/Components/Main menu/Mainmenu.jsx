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
import "./Mainmenu.css";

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

  function openHomePage() {
    navigate("/home");
  }

  async function backToLogin() {
    await signOut();
    //navigate("/login");
  }

  return (
    <main className="main-menu">
      <section className="main-menu__panel">
        <p className="main-menu__eyebrow">Halállabirintus</p>
        <h1>Válaszd ki az utadat</h1>
        <div className="main-menu__actions">
          <Menubutton text={"Új kaland"} onClick={startNewGame} />
          <Menubutton text={"Kaland folytatása"} onClick={continueGame} />
          <Menubutton text={"A játék világa"} onClick={openHomePage} />
          {isAdmin && <Menubutton text={"Szerkesztő"} onClick={enterEditor} />}
          <Menubutton text={"Kijelentkezés"} onClick={backToLogin} />
        </div>
      </section>
    </main>
  );
}

export default Mainmenu;
