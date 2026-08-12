import { useContext, useState } from "react";
import { GameContext } from "../../../Context/GameContext";
import applyEnemyRewards from "../../../utils/applyEnemyRewards";
import "./Combat.css";

function Combat({ enemy, nextSectionId }) {
  const { gameData, playerState, setPlayerState } = useContext(GameContext);

  const [enemyHP, setEnemyHP] = useState(enemy.stamina ?? enemy.hp ?? 10);

  const [message, setMessage] = useState(
    `Egy ${enemy.name} állja el az utadat!`,
  );

  const [combatEnded, setCombatEnded] = useState(false);

  const playerHP = playerState.stats.stamina;

  function calculateDamage(attackerSkill, defenderSkill) {
    const baseDamage = 2;

    const difference = attackerSkill - defenderSkill;

    return Math.max(1, baseDamage + difference);
  }

  function handleAttack() {
    if (combatEnded) {
      return;
    }

    const playerDamage = calculateDamage(
      playerState.stats.skill,
      enemy.skill ?? 5,
    );

    const newEnemyHP = Math.max(0, enemyHP - playerDamage);

    setEnemyHP(newEnemyHP);

    if (newEnemyHP === 0) {
      setCombatEnded(true);

      const goldReward = enemy.goldReward ?? 0;
      const droppedItems = enemy.dropItemIds ?? [];

      const droppedItemNames = droppedItems.map((itemId) => {
        const item = gameData.items.find((item) => item.id === itemId);

        return item?.name ?? itemId;
      });

      let rewardMessage = `Legyőzted: ${enemy.name}!`;

      if (goldReward > 0) {
        rewardMessage += ` +${goldReward} arany.`;
      }

      if (droppedItemNames.length > 0) {
        rewardMessage += ` Tárgyat találtál: ${droppedItemNames.join(", ")}.`;
      }

      setMessage(rewardMessage);

      return;
    }

    const enemyDamage = calculateDamage(
      enemy.skill ?? 5,
      playerState.stats.skill,
    );

    const newPlayerHP = Math.max(0, playerHP - enemyDamage);

    setPlayerState((previousState) => ({
      ...previousState,

      stats: {
        ...previousState.stats,
        stamina: newPlayerHP,
      },
    }));

    if (newPlayerHP === 0) {
      setMessage(`${enemy.name} legyőzött téged.`);

      setCombatEnded(true);

      return;
    }

    setMessage(
      `${playerDamage} sebzést okoztál. ` +
        `${enemy.name} ${enemyDamage} sebzést okozott neked.`,
    );
  }

  function handleContinue() {
    setPlayerState((previousState) => {
      const stateWithRewards = applyEnemyRewards(previousState, enemy);

      return {
        ...stateWithRewards,

        currentLocation: nextSectionId ?? stateWithRewards.currentLocation,
      };
    });
  }

  function handleRestart() {
    setPlayerState((previousState) => ({
      ...previousState,

      stats: {
        ...previousState.stats,

        stamina: previousState.maxStamina ?? 20,
      },

      currentLocation: "gate",
    }));
  }

  const playerDefeated = playerHP === 0;

  return (
    <section className="combat">
      <h2>Harc</h2>

      <p className="combat-message">{message}</p>

      <div className="combatants">
        <article className="combatant">
          <h3>Játékos</h3>

          <p>Életerő: {playerHP}</p>

          <p>Ügyesség: {playerState.stats.skill}</p>
        </article>

        <article className="combatant">
          <h3>{enemy.name}</h3>

          {enemy.imageUrl && <img src={enemy.imageUrl} alt={enemy.name} />}

          <p>
            Életerő: {enemyHP}/{enemy.stamina ?? enemy.hp ?? 10}
          </p>

          <p>Ügyesség: {enemy.skill ?? 5}</p>
        </article>
      </div>

      {!combatEnded && (
        <button type="button" onClick={handleAttack}>
          Támadás
        </button>
      )}

      {combatEnded && !playerDefeated && (
        <button type="button" onClick={handleContinue}>
          Tovább
        </button>
      )}

      {combatEnded && playerDefeated && (
        <button type="button" onClick={handleRestart}>
          Újrakezdés
        </button>
      )}
    </section>
  );
}

export default Combat;
