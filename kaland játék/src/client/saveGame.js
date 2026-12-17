import auth from "../firebase/auth";

async function getSaveTarget(mainUrl) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("You must be logged in to access saved games.");
  }

  const token = await user.getIdToken();
  return {
    uid: user.uid,
    url: `${mainUrl}saves/${user.uid}.json?auth=${token}`,
  };
}

export async function loadGame(mainUrl) {
  const { url } = await getSaveTarget(mainUrl);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to load save data.");
  }
  const save = await response.json();
  return save?.saveData;
}

export const saveGame = async (mainUrl, playerState) => {
  const { uid, url } = await getSaveTarget(mainUrl);

  const saveData = {
    playerId: uid,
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
