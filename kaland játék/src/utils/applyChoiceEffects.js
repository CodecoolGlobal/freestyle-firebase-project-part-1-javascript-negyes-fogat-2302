function applyChoiceEffects(player, effects) {
  const newState = { ...player };
  effects.forEach((effect) => {
    switch (effect.type) {
      case "addItem":
        newState.inventory.push(effect.itemId);
        break;
      case "removeItem":
        newState.inventory = newState.inventory.filter(
          (item) => item !== itemId,
        );
        break;
      case "stat":
        newState.stats[effect.stat] += effect.value;
        break;
    }
  });
  return newState;
}

export default applyChoiceEffects;
