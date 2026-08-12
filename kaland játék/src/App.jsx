import { useState, useEffect } from "react";
import Mainmenu from "./Components/Main menu/Mainmenu";
import Game from "./Components/Game/Game";
import { GameContext } from "./Components/Context/GameContext";
import Editor from "./Components/Editor/Editor";

export const MAIN_URL =
  "https://negyes-fogat-game-default-rtdb.europe-west1.firebasedatabase.app/";

const GAME_ID = "-OzM91S97ekwjMqsBnv-";

const DATA_URL = `${MAIN_URL}data/${GAME_ID}.json`;

function App() {
  const [isInGame, setIsInGame] = useState(false);

  const [playerState, setPlayerState] = useState({});

  const [gameData, setGameData] = useState(null);
  const [gameDataKey, setGameDataKey] = useState(null);
  const [loadingState, setLoadingState] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    async function fetchGameData() {
      try {
        setLoadingState(true);
        setErrorMessage("");

        const response = await fetch(DATA_URL);

        if (!response.ok) {
          throw new Error("Failed to load game data.");
        }
        const gameData = Object.entries(await response.json());
        setGameData(gameData[0][1]);
        setGameDataKey(gameData[0][0]);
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

  if (errorMessage) return <div className="error">{errorMessage}</div>;
  if (isEditing) return  <GameContext value={{gameData:gameData, setGameData:setGameData, gameDataKey:gameDataKey, MAIN_URL:MAIN_URL}}><Editor/></GameContext>
  return (
    <GameContext
      value={{
        gameData,
        playerState,
        setPlayerState,
        setErrorMessage,
      }}
    >
      {
        isInGame ? (
          <Game />
        ) : (
          <Mainmenu setIsInGame={setIsInGame} setIsEditing={setIsEditing} MAIN_URL={MAIN_URL} />
        )
      }
    </GameContext>
  );
}

export default App;

