import Menubutton from "./Menubutton";
import { GameContext } from "../../Context/GameContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthProvider";
import "./Mainmenu.css";

function Mainmenu() {
  const { isAdmin, user, signOut } = useAuth();
  const {
    setPlayerState,
    gameData,
    setErrorMessage,
    setLoadingState,
    MAIN_URL,
  } = useContext(GameContext);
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
      usedChoiceIds: [],

      currentLocation: gameData.book.startSectionId,
    };

    setPlayerState(startingState);
    navigate("/game");
  }

  async function continueGame() {
    try {
      setLoadingState(true);
      const response = await fetch(SAVE_URL);

      if (!response.ok) {
        throw new Error("Failed to load save data.");
      }

      const saves = await response.json();

      if (!saves) {
        throw new Error("Nincsen mentett játék.");
      }

      const matchingSave = Object.values(saves).find(
        (save) => save.playerId === user.uid,
      );

      if (!matchingSave) {
        throw new Error("Nem található mentés ehhez a játékoshoz.");
      }
      setPlayerState({
        ...matchingSave.saveData,

        completedPuzzleIds: matchingSave.saveData.completedPuzzleIds ?? [],

        defeatedEnemyIds: matchingSave.saveData.defeatedEnemyIds ?? [],

        inventory: matchingSave.saveData.inventory ?? [],
      });
      (setLoadingState(false), navigate("/game"));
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
  }

  return (
    <main className="main-menu">
      <section className="main-menu__panel">
        <p className="main-menu__eyebrow">Halállabirintus</p>
        <h1>Válaszd ki az utadat</h1>
        <div className="main-menu__actions">
          <Menubutton text={"Új kaland"} onClick={startNewGame} />
          <Menubutton
            text={"Mentett kaland folytatása"}
            onClick={continueGame}
          />
          <Menubutton text={"A játék világa"} onClick={openHomePage} />
          {isAdmin && <Menubutton text={"Szerkesztő"} onClick={enterEditor} />}
          <Menubutton text={"Kijelentkezés"} onClick={backToLogin} />
        </div>
      </section>
    </main>
  );
}

export default Mainmenu;
