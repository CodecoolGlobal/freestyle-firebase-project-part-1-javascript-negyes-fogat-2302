import { fetchData, data, addNewElementToParent } from "./utils.js";

export function renderAchievements(root) {
  const achievements = document.createElement("div");
  data.achievements.forEach((achievement) => {
    const card = addNewElementToParent(
      "div",
      achievements,
      "achievement-card",
      null,
    );
    card.innerHTML = `
    <h2>${achievement.name}</h2>
    <div>ID: ${achievement.id}</div>
    <div>Description: ${achievement.description}</div>
    <div>Unlocked: ${achievement.unlocked}</div>
    `;
  });
  root.appendChild(achievements);
}
