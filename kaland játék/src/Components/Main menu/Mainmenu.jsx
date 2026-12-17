import Menubutton from "./Menubutton";
import { GameContext } from "../../Context/GameContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthProvider";
import { loadGame } from "../../client/saveGame";
import "./Mainmenu.css";

function Mainmenu() {
  const { isAdmin, signOut } = useAuth();
  const {
    setPlayerState,
    gameData,
    setErrorMessage,
    setLoadingState,
    MAIN_URL,
  } = useContext(GameContext);
  const navigate = useNavigate();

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
      const saveData = await loadGame(MAIN_URL);
      if (!saveData) {
        throw new Error("Nem található mentés ehhez a játékoshoz.");
      }
      setPlayerState({
        ...saveData,
        completedPuzzleIds: saveData.completedPuzzleIds ?? [],
        defeatedEnemyIds: saveData.defeatedEnemyIds ?? [],
        usedChoiceIds: saveData.usedChoiceIds ?? [],
        inventory: saveData.inventory ?? [],
      });
      navigate("/game");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoadingState(false);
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
