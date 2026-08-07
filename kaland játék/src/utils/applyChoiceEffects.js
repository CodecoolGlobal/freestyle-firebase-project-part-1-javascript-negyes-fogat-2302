function applyChoiceEffects(player, effects = []) {
  const newState = {
    ...player,

    stats: {
      ...player.stats,
    },

    inventory: [...(player.inventory ?? [])],

    completedPuzzleIds: [...(player.completedPuzzleIds ?? [])],

    defeatedEnemyIds: [...(player.defeatedEnemyIds ?? [])],
  };

  effects.forEach((effect) => {
    switch (effect.type) {
      case "addItem": {
        const alreadyHasItem = newState.inventory.includes(effect.itemId);

        if (!alreadyHasItem) {
          newState.inventory.push(effect.itemId);
        }

        break;
      }

      case "removeItem":
        newState.inventory = newState.inventory.filter(
          (itemId) => itemId !== effect.itemId,
        );

        break;

      case "stat":
        if (["gold", "stamina"].includes(effect.stat)) {
          newState.stats[effect.stat] = Math.max(
            0,
            newState.stats[effect.stat] + effect.value,
          );
        } else {
          newState.stats[effect.stat] += effect.value;
        }

        break;

      default:
        console.warn(`Ismeretlen effect: ${effect.type}`);
    }
  });

  return newState;
}

export default applyChoiceEffects;
