function applyEnemyRewards(playerState, enemy) {
  const defeatedEnemyIds = playerState.defeatedEnemyIds ?? [];

  // Ha ezt az ellenfelet már legyőztük,
  // semmilyen jutalmat ne adjunk újra.
  // hiszen ez nem egy bug hanem egy feature
  if (defeatedEnemyIds.includes(enemy.id)) {
    return playerState;
  }

  const newState = {
    ...playerState,

    stats: {
      ...playerState.stats,
    },

    inventory: [...(playerState.inventory ?? [])],

    defeatedEnemyIds: [...defeatedEnemyIds],
  };

  // Arany jutalom
  newState.stats.gold += enemy.goldReward ?? 0;

  // Tárgy jutalom
  const droppedItems = enemy.dropItemIds ?? [];

  droppedItems.forEach((itemId) => {
    if (!newState.inventory.includes(itemId)) {
      newState.inventory.push(itemId);
    }
  });

  // Ellenfél megjelölése legyőzöttként
  newState.defeatedEnemyIds.push(enemy.id);

  return newState;
}

export default applyEnemyRewards;
