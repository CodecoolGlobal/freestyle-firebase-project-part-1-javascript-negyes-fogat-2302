import { fetchData, data, addNewElementToParent, createPostRequest, selectSurvivor, cancelAssignemnt, showMessage } from "./utils.js";
import { renderPage } from "./script.js";

export function renderResearch(root) {
  const researches = document.createElement("div");
  data.researches.forEach((research) => {
    const card = addNewElementToParent(
      "div",
      researches,
      "research-card",
      null,
    );
    card.innerHTML = `
    <h2>${research.name}</h2>
    <div>${research.description}</div>
    <div>Food cost: ${research.costFood}</div>
    <div>Wood cost: ${research.costWood}</div>
    <div>Stone cost: ${research.costStone}</div>
    <div>Metal cost: ${research.costMetal}</div>
    `;
    if (research.completed) card.classList.add("completed-research")
    else if (research.status === 0){
      const researchButton = addNewElementToParent("button", card, "card-button", "Research", research.id);
      researchButton.addEventListener("click", event => selectSurvivor(event, doResearch));
    }
    else{
      const cancelButton = addNewElementToParent("button", card, "card-button", "Cancel assignment", research.id);
      cancelButton.addEventListener("click", () => cancelAssignemnt(research.id, "research"));
    }
  });
  root.appendChild(researches);
}


async function doResearch(researchId, survivorId){
  await showMessage(await createPostRequest("/api/research", {"researchId":researchId, "assignedSurvivor":survivorId}));
  renderPage("Research");
}