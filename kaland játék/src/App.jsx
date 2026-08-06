import { useState, useEffect } from "react";
import Mainmenu from "./Components/Main menu/Mainmenu";
import Game from "./Components/Game/Game";
import { GameContext } from "./Components/Context/GameContext";

export const MAIN_URL =
  "https://negyes-fogat-game-default-rtdb.europe-west1.firebasedatabase.app/";
const DATA_URL = MAIN_URL + "data.json";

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

        const loadedGameData = firebaseData.book
          ? firebaseData
          : Object.values(firebaseData)[0];

        setGameData(loadedGameData);
      } catch (error) {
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

  if (errorMessage) return <div className="error">{errorMessage}</div>;
  return (
    <GameContext
      value={{
        gameData: gameData,
        playerState: playerState,
        setPlayerState: setPlayerState,
        setErrorMessage: setErrorMessage,
      }}
    >
      {
        isInGame ? (
          <Game /> /*Game shit*/
        ) : (
          <Mainmenu setIsInGame={setIsInGame} MAIN_URL={MAIN_URL} />
        ) /*Main menu*/
      }
    </GameContext>
  );
}

export default App;
