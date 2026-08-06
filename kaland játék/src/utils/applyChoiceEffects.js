function applyChoiceEffects(player, effects) {
  const newState = {
    stats: { ...player.stats },
    inventory: [...player.inventory],
  };
  effects.forEach((effect) => {
    switch (effect.type) {
      case "addItem":
        newState.inventory.push(effect.itemId);
        break;
      case "removeItem":
        newState.inventory = newState.inventory.filter(
          (item) => item !== effect.itemId,
        );
        break;
      case "stat":
        if (["gold", "stamina"].includes(effect.stat))
          newState.stats[effect.stat] = Math.max(
            0,
            newState.stats[effect.stat] + effect.value,
          );
        else newState.stats[effect.stat] += effect.value;
        break;
    }
  });
  return newState;
}

export default applyChoiceEffects;
