function checkSingleRequirement(requirement, playerState) {
  switch (requirement.type) {
    case "stat":
      const playerValue = playerState.stats[requirement.stat];
      switch (requirement.operator) {
        case ">":
          return playerValue > requirement.value;
        case ">=":
          return playerValue >= requirement.value;
        case "<":
          return playerValue < requirement.value;
        case "<=":
          return playerValue <= requirement.value;
        case "==":
          return playerValue == requirement.value;
        case "!=":
          return playerValue != requirement.value;
        default:
          return false;
      }
    case "hasItem":
      return playerState.inventory.includes(requirement.itemId);
    default:
      return false;
  }
}

function checkRequirements(requirements, playerState) {
  for (let requirement of requirements) {
    if (!checkSingleRequirement(requirement, playerState)) return false;
  }
  return true;
}

export default checkRequirements;
