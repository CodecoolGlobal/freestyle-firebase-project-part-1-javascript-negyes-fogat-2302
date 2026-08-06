function applyChoiceEffects(playerState, effects = {}) {
  const newState = {
    ...playerState,

    stats: {
      ...playerState.stats,
    },

    inventory: [...playerState.inventory],
  };

  const statNames = ["skill", "stamina", "luck", "gold"];

  statNames.forEach((statName) => {
    const change = effects[statName];

    if (typeof change === "number") {
      newState.stats[statName] = (newState.stats[statName] ?? 0) + change;
    }
  });

  // Stamina and gold cannot go below zero
  newState.stats.stamina = Math.max(0, newState.stats.stamina);

  newState.stats.gold = Math.max(0, newState.stats.gold);

  // Correct property name: addItemIds
  const itemsToAdd = effects.addItemIds ?? [];

  itemsToAdd.forEach((itemId) => {
    if (!newState.inventory.includes(itemId)) {
      newState.inventory.push(itemId);
    }
  });

  const itemsToRemove = effects.removeItemIds ?? [];

  newState.inventory = newState.inventory.filter(
    (itemId) => !itemsToRemove.includes(itemId),
  );

  return newState;
}

export default applyChoiceEffects;
