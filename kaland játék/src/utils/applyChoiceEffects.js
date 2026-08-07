function applyChoiceEffects(player, effects = []) {
  const newState = {
    ...player,

    stats: {
      ...(player.stats ?? {}),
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

      case "removeItem": {
        newState.inventory = newState.inventory.filter(
          (itemId) => itemId !== effect.itemId,
        );

        break;
      }

      case "stat": {
        const currentValue = newState.stats[effect.stat] ?? 0;

        newState.stats[effect.stat] = currentValue + effect.value;

        // Életerő és arany ne mehessen 0 alá
        if (effect.stat === "stamina" || effect.stat === "gold") {
          newState.stats[effect.stat] = Math.max(
            0,
            newState.stats[effect.stat],
          );
        }

        break;
      }

      default:
        console.warn(`Ismeretlen effect típus: ${effect.type}`);
    }
  });

  return newState;
}

export default applyChoiceEffects;
