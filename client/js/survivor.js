import { fetchData, data, addNewElementToParent } from "./utils.js";

export function renderSurvivors(root) {
  const survivors = document.createElement("div");
  data.survivors.forEach((survivor) => {
    const card = addNewElementToParent("div", survivors, "survivor-card", null);
    card.innerHTML = `
    <h2>${survivor.name}</h2>
    <img src=/images/${survivor.image}></img>
    <div>Role: ${survivor.role}</div>
    <div>Health: ${survivor.health}</div>
    <div>Energy: ${survivor.energy}</div>
    <div>Status: ${survivor.status}</div>
    `;
  });
  root.appendChild(survivors);
}
