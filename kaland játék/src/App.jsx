import { useState, useEffect } from "react";
import Mainmenu from "./Components/Main menu/Mainmenu";
import Game from "./Components/Game/Game";
import { GameContext } from "./Context/GameContext";
import Editor from "./Components/Editor/Editor";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import AdminOnly from "./Components/Navigation/AdminOnly";
import Protected from "./Components/Navigation/Protected";
import GuestOnly from "./Components/Navigation/GuestOnly";
import LogInPage from "./Components/LogInPage/LogInPage";
import AuthProvider, { useAuth } from "./Context/AuthProvider";
import HomePage from "./Components/HomePage/HomePage";
import auth from "./firebase/auth";

export const MAIN_URL =
  "https://negyes-fogat-game-default-rtdb.europe-west1.firebasedatabase.app/";

const GAME_ID = "-OzM91S97ekwjMqsBnv-";
const DATA_URL = `${MAIN_URL}data/${GAME_ID}.json`;

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  auth.currentUser?.getIdTokenResult()
  .then((idTokenResult) => {
     if (!!idTokenResult.claims.admin) {
       setIsAdmin(true)
     }
  })
  .catch((error) => {
    console.log(error);
  });
  
  const [playerState, setPlayerState] = useState({});
  
  const [gameData, setGameData] = useState(null);
  const [loadingState, setLoadingState] = useState(false);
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
        setGameData(await response.json());
      } catch (error) {
        console.error(error);

        setErrorMessage(error.message);
      } finally {
        setLoadingState(false);
      }
    }

    fetchGameData();
  }, []);

  if (loadingState || !gameData) {
    return <div className="loading">Loading game...</div>;
  }
  if (errorMessage) return <div className="error">{errorMessage}</div>;
  return (
    <AuthProvider>
      <GameContext
        value={{
          gameData,
          setGameData,
          GAME_ID,
          MAIN_URL,
          setPlayerState,
          setErrorMessage,
          setLoadingState,
          playerState,
        }}
      >
        <BrowserRouter>
          <Routes>
            <Route
              path="/editor"
              element={
                <AdminOnly>
                  <Editor />
                </AdminOnly>
              }
            />
            <Route
              path="/game"
              element={
                <Protected>
                  <Game />
                </Protected>
              }
            />
            <Route
              path="/login"
              element={
                <GuestOnly>
                  <LogInPage />
                </GuestOnly>
              }
            />
            <Route path="/" element={<Protected><Mainmenu /></Protected>} />
          </Routes>
        </BrowserRouter>
      </GameContext>
    </AuthProvider>
  );
}

export default App;
