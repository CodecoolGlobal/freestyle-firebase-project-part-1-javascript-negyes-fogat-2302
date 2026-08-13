import { useContext, useState } from "react";
import { GameContext } from "../Context/GameContext";
import { saveGame } from "../client/saveGame";

function SaveButton() {
  const { playerState, MAIN_URL } = useContext(GameContext);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage("");

      await saveGame(MAIN_URL, playerState);

      setMessage("Game saved!");
    } catch (error) {
      console.error(error);
      setMessage("Could not save the game.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <button type="button" onClick={handleSave} disabled={saving}>
        {saving ? "Saving..." : "Save Game"}
      </button>

      {message && <p>{message}</p>}
    </div>
  );
}

export default SaveButton;
