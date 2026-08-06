function applyDataEffects(playerState, effects = {}) {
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
  // az életerő és a pénz nem megy nulla alá :) //

  newState.stats.stamina = Math.max(0, newState.stats.stamina);
  newState.stats.gold = Math.max(0, newState.stats.gold);
  const itemsToAdd = effects.addItemsIds ?? [];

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
export default applyDataEffects;
