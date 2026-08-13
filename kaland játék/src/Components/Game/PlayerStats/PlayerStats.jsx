import { useContext } from "react";
import { GameContext } from "../../../Context/GameContext";

function PlayerStats() {
  const { gameData, playerState } = useContext(GameContext);

  const inventoryItems = playerState.inventory
    .map((itemId) => gameData.items.find((item) => item.id === itemId))
    .filter(Boolean);

  return (
    <aside className="player-stats">
      <img
        className="player-portrait"
        src="/characters/player-adventurer.png"
        alt="A játékos kalandozó"
      />
      <h2>Játékos</h2>

      <div className="stat-list">
        <p>Ügyesség: {playerState.stats.skill}</p>

        <p>Életerő: {playerState.stats.stamina}</p>

        <p>Szerencse: {playerState.stats.luck}</p>

        <p>Arany: {playerState.stats.gold}</p>
      </div>

      <h3>Felszerelés</h3>

      {inventoryItems.length === 0 ? (
        <p>A hátizsák üres.</p>
      ) : (
        <ul>
          {inventoryItems.map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong>

              {item.description && <span> – {item.description}</span>}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default PlayerStats;
