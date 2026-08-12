function convertToArray(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (value && typeof value === "object") {
    return Object.values(value);
  }

  return [];
}

function applyDataEffects(playerState, effects = {}) {
  const newState = {
    ...playerState,

    stats: {
      ...(playerState.stats ?? {}),
    },

    inventory: [...(playerState.inventory ?? [])],

    completedPuzzleIds: [...(playerState.completedPuzzleIds ?? [])],

    defeatedEnemyIds: [...(playerState.defeatedEnemyIds ?? [])],
  };

  // -------------------------
  // STATS
  // -------------------------

  const statNames = ["skill", "stamina", "luck", "gold"];

  statNames.forEach((statName) => {
    const change = effects?.[statName];

    if (typeof change === "number") {
      newState.stats[statName] = (newState.stats[statName] ?? 0) + change;
    }
  });

  if (typeof newState.stats.stamina === "number") {
    newState.stats.stamina = Math.max(0, newState.stats.stamina);
  }

  if (typeof newState.stats.gold === "number") {
    newState.stats.gold = Math.max(0, newState.stats.gold);
  }

  // -------------------------
  // ADD ITEMS
  // -------------------------

  const itemsToAdd = convertToArray(effects?.addItemIds);

  itemsToAdd.forEach((itemId) => {
    if (!newState.inventory.includes(itemId)) {
      newState.inventory.push(itemId);
    }
  });

  // -------------------------
  // REMOVE ITEMS
  // -------------------------

  const itemsToRemove = convertToArray(effects?.removeItemIds);

  newState.inventory = newState.inventory.filter(
    (itemId) => !itemsToRemove.includes(itemId),
  );

  return newState;
}

export default applyDataEffects;
