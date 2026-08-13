import { useContext, useState } from "react";
import { GameContext } from "../../../Context/GameContext";
import applyEnemyRewards from "../../../utils/applyEnemyRewards";
import "./Combat.css";

function Combat({ enemy, nextSectionId }) {
  const { gameData, playerState, setPlayerState } =
    useContext(GameContext);

  // Temporary player stats.
  // These can later be moved into a separate player data component.
  const playerStats = {
    stamina: playerState.stats.stamina,
    damage: 5,
    defense: 5,
    attack: 4,
    crit: 5,
  };

  // Temporary enemy stats.
  // Later these can come from the enemy data.
  const enemyStats = {
    name: enemy.name,
    stamina: enemy.stamina ?? enemy.hp ?? 10,
    damage: enemy.damage ?? 5,
    defense: enemy.defense ?? 4,
    attack: enemy.attack ?? 4,
    crit: enemy.crit ?? 5,
  };

  const [enemyHP, setEnemyHP] = useState(enemyStats.stamina);

  const [message, setMessage] = useState(
    `Egy ${enemyStats.name} állja el az utadat!`
  );

  const [combatEnded, setCombatEnded] = useState(false);

  const playerHP = playerStats.stamina;

  function rollD20() {
    return Math.floor(Math.random() * 20) + 1;
  }

  function rollD6() {
    return Math.floor(Math.random() * 6) + 1;
  }

  function performAttack(attacker, defender) {
    const d20 = rollD20();

    // Natural 1 = automatic miss
    if (d20 === 1) {
      return {
        hit: false,
        critical: false,
        d20,
        damage: 0,
      };
    }

    // Natural 20 = automatic critical hit
    const critical = d20 === 20;

    // Attack roll
    const attackRoll = d20 + attacker.attack;

    // If the attack doesn't beat the enemy's defense, it misses
    if (!critical && attackRoll < defender.defense) {
      return {
        hit: false,
        critical: false,
        d20,
        attackRoll,
        damage: 0,
      };
    }

    // Roll damage
    const d6 = rollD6();

    // Normal damage = damage stat + d6
    // Critical damage = damage stat + (d6 * 2)
    const damage = critical
      ? attacker.damage + d6 * 2
      : attacker.damage + d6;

    return {
      hit: true,
      critical,
      d20,
      attackRoll,
      d6,
      damage,
    };
  }

  function handleAttack() {
    if (combatEnded) {
      return;
    }

    // ==========================================
    // PLAYER ATTACK
    // ==========================================

    const playerAttack = performAttack(
      playerStats,
      enemyStats
    );

    if (!playerAttack.hit) {
      if (playerAttack.d20 === 1) {
        setMessage(
          "Kritikus hiba! Elvétetted a támadást."
        );
      } else {
        setMessage(
          `Elvétetted a támadást! (${playerAttack.d20} + ${playerStats.attack} = ${playerAttack.attackRoll})`
        );
      }
    } else {
      const newEnemyHP = Math.max(
        0,
        enemyHP - playerAttack.damage
      );

      setEnemyHP(newEnemyHP);

      if (playerAttack.critical) {
        setMessage(
          `KRITIKUS TALÁLAT! ${playerAttack.d20}-at dobtál. ${playerAttack.damage} sebzést okoztál!`
        );
      } else {
        setMessage(
          `Talált! ${playerAttack.d20} + ${playerStats.attack} = ${playerAttack.attackRoll}. ${playerAttack.damage} sebzést okoztál.`
        );
      }

      // Enemy defeated
      if (newEnemyHP === 0) {
        setCombatEnded(true);

        const goldReward = enemy.goldReward ?? 0;
        const droppedItems = enemy.dropItemIds ?? [];

        const droppedItemNames = droppedItems.map(
          (itemId) => {
            const item = gameData.items.find(
              (item) => item.id === itemId
            );

            return item?.name ?? itemId;
          }
        );

        let rewardMessage = `Legyőzted: ${enemyStats.name}!`;

        if (goldReward > 0) {
          rewardMessage += ` +${goldReward} arany.`;
        }

        if (droppedItemNames.length > 0) {
          rewardMessage += ` Tárgyat találtál: ${droppedItemNames.join(
            ", "
          )}.`;
        }

        setMessage(rewardMessage);

        return;
      }
    }

    // ==========================================
    // ENEMY ATTACK
    // ==========================================

    const enemyAttack = performAttack(
      enemyStats,
      playerStats
    );

    if (!enemyAttack.hit) {
      setMessage((previousMessage) => {
        if (enemyAttack.d20 === 1) {
          return (
            previousMessage +
            ` ${enemyStats.name} kritikus hibát vétett és elvétette a támadást.`
          );
        }

        return (
          previousMessage +
          ` ${enemyStats.name} elvétette a támadást.`
        );
      });

      return;
    }

    const newPlayerHP = Math.max(
      0,
      playerHP - enemyAttack.damage
    );

    setPlayerState((previousState) => ({
      ...previousState,

      stats: {
        ...previousState.stats,
        stamina: newPlayerHP,
      },
    }));

    if (newPlayerHP === 0) {
      setMessage(
        `${enemyStats.name} legyőzött téged.`
      );

      setCombatEnded(true);

      return;
    }

    setMessage((previousMessage) => {
      if (enemyAttack.critical) {
        return (
          previousMessage +
          ` ${enemyStats.name} KRITIKUS TALÁLATOT ért el és ${enemyAttack.damage} sebzést okozott!`
        );
      }

      return (
        previousMessage +
        ` ${enemyStats.name} ${enemyAttack.damage} sebzést okozott neked.`
      );
    });
  }

  function handleContinue() {
    setPlayerState((previousState) => {
      const stateWithRewards = applyEnemyRewards(
        previousState,
        enemy
      );

      return {
        ...stateWithRewards,
        currentLocation:
          nextSectionId ??
          stateWithRewards.currentLocation,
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
  const enemyImageUrl =
    enemy.id === "bone-wolf" ? "/enemies/bone-wolf.png" : enemy.imageUrl;

  return (
    <section className="combat">
      <h2>Harc</h2>

      <p className="combat-message">
        {message}
      </p>

      <div className="combatants">
        <article className="combatant">
          <h3>Játékos</h3>

          <img
            className="combatant-player-image"
            src="/characters/player-adventurer.png"
            alt="A játékos kalandozó"
          />

          <p>
            Életerő: {playerHP}/
            {playerState.maxStamina ?? 20}
          </p>

          <p>Damage: {playerStats.damage}</p>
          <p>Defense: {playerStats.defense}</p>
          <p>Attack: {playerStats.attack}</p>
          <p>Crit: {playerStats.crit}</p>
        </article>

        <article className="combatant">
          <h3>{enemyStats.name}</h3>

          {enemyImageUrl && (
            <img
              src={enemyImageUrl}
              alt={enemyStats.name}
              onError={(event) => {
                event.currentTarget.src = "/enemies/bone-wolf.png";
              }}
            />
          )}

          <p>
            Életerő: {enemyHP}/{enemyStats.stamina}
          </p>

          <p>Damage: {enemyStats.damage}</p>
          <p>Defense: {enemyStats.defense}</p>
          <p>Attack: {enemyStats.attack}</p>
          <p>Crit: {enemyStats.crit}</p>
        </article>
      </div>

      {!combatEnded && (
        <button
          type="button"
          onClick={handleAttack}
        >
          Támadás
        </button>
      )}

      {combatEnded && !playerDefeated && (
        <button
          type="button"
          onClick={handleContinue}
        >
          Tovább
        </button>
      )}

      {combatEnded && playerDefeated && (
        <button
          type="button"
          onClick={handleRestart}
        >
          Újrakezdés
        </button>
      )}
    </section>
  );
}

export default Combat;
