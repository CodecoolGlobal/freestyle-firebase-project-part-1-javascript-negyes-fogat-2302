import { useState, useEffect } from "react";
import Mainmenu from "./Components/Main menu/Mainmenu";
import Game from "./Components/Game/Game";
import { GameContext } from "./Components/Context/GameContext";
import HomePage from "./Components/HomePage/HomePage";

export const MAIN_URL =
  "https://negyes-fogat-game-default-rtdb.europe-west1.firebasedatabase.app/";

const GAME_ID = "-OzM91S97ekwjMqsBnv-";

const DATA_URL = `${MAIN_URL}data/${GAME_ID}.json`;

function App() {
  const [isInGame, setIsInGame] = useState(false);

  const [playerState, setPlayerState] = useState({});

  const [gameData, setGameData] = useState(null);

  const [loadingState, setLoadingState] = useState(true);

  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fetchGameData() {
      try {
        setLoadingState(true);
        setErrorMessage("");

        const response = await fetch(DATA_URL);

        if (!response.ok) {
          throw new Error("Failed to load game data.");
        }

        const firebaseData = await response.json();

        if (!firebaseData) {
          throw new Error("A Firebase nem adott vissza játékadatot.");
        }

        console.log("Firebase game data:", firebaseData);

        console.log("Firebase puzzles:", firebaseData.puzzles);

        setGameData(firebaseData);
      } catch (error) {
        console.error(error);

        setErrorMessage(error.message);
      } finally {
        setLoadingState(false);
      }
    }

    fetchGameData();
  }, []);

  if (loadingState) {
    return <div className="loading">Loading game...</div>;
  }

  if (errorMessage) {
    return <div className="error">{errorMessage}</div>;
  }

  return (
    <HomePage>
      <GameContext
        value={{
          gameData,
          playerState,
          setPlayerState,
          setErrorMessage,
        }}
      >
        {isInGame ? <Game /> : <Mainmenu setIsInGame={setIsInGame} MAIN_URL={MAIN_URL} />}
      </GameContext>
    </HomePage>
  );
}

export default App;
