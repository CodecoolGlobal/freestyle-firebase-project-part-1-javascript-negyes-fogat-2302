function checkSingleRequirement(requirement, playerState) {
  switch (requirement.type) {
    case "stat":
      switch (requirement.operator) {
        case ">":
          return player.stats[requirement.stat] > requirement.value;
        case ">=":
          return player.stats[requirement.stat] >= requirement.value;
        case "<":
          return player.stats[requirement.stat] < requirement.value;
        case "<=":
          return player.stats[requirement.stat] <= requirement.value;
        case "==":
          return player.stats[requirement.stat] == requirement.value;
        case "!=":
          return player.stats[requirement.stat] != requirement.value;
        default:
          return false;
      }
    case "hasItem":
      return player.inventory.includes(requirement.itemId);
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
