import auth from "../firebase/auth";

export const saveGame = async (mainUrl, playerState) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("You must be logged in to save the game.");
  }

  const url = `${mainUrl}saves/${user.uid}.json?auth=${user.accessToken}`;

  const saveData = {
    playerId: user.uid,
    saveData: playerState,
  };

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(saveData),
  });

  if (!response.ok) {
    throw new Error("Could not save the game.");
  }

  return await response.json();
};
