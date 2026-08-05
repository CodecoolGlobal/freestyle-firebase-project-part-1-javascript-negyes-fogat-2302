import { renderPage } from "./script.js";
import {
  data,
  addNewElementToParent,
  createPostRequest,
  selectSurvivor,
  doRepair,
  cancelAssignemnt,
  showMessage
} from "./utils.js";

export function renderBuildings(root) {
  const buildings = document.createElement("div");
  data.buildings.forEach((building) => {
    const card = addNewElementToParent("div", buildings, "building-card", null);
    card.innerHTML = `
    <h2>${building.name}</h2>
    <img src=/images/${building.image}></img>
    <div>${building.description}</div>
    <div>Level: ${building.level}</div>
    <div>Food cost: ${building.costFood}</div>
    <div>Wood cost: ${building.costWood}</div>
    <div>Stone cost: ${building.costStone}</div>
    <div>Metal cost: ${building.costMetal}</div>
    <div>Condition: ${building.condition}</div>
    <div>Status: ${building.status ? building.status : "Idle"}</div>
    `;
    if (building.status === 0) {
      const buildButton = addNewElementToParent(
        "button",
        card,
        "card-button",
        building.level ? "Upgrade" : "Build",
        building.id,
      );
      buildButton.addEventListener("click", (event) =>
        selectSurvivor(event, upgradeBuilding),
      );
      if (building.level > 0) {
        if (building.isWorkable){
          const workButton = addNewElementToParent(
            "button",
            card,
            "card-button",
            "Work",
            building.id,
          );
          workButton.addEventListener("click", (event) =>
            selectSurvivor(event, workBuilding),
          );
        }
        if (building.condition < 50) {
          const repairButton = addNewElementToParent(
            "button",
            card,
            "card-button",
            "Repair",
            building.id,
          );
          repairButton.addEventListener("click", (event) =>
            selectSurvivor(event, doRepair, "buildings"),
          );
        }
      }
    }
    else if (building.status === "Broken"){
      const repairButton = addNewElementToParent("button", card, "card-button", "Repair", building.id);
      repairButton.addEventListener("click", event => selectSurvivor(event, doRepair));      
    }
    else{
      const cancelButton = addNewElementToParent("button", card, "card-button", "Cancel assignment", building.id);
      cancelButton.addEventListener("click", () => cancelAssignemnt(building.id, "buildings"));
    }
  });
  root.appendChild(buildings);
}

async function upgradeBuilding(buildingId, survivorId) {
  await showMessage(
    await createPostRequest("/api/build", {
      buildingId: buildingId,
      assignedSurvivor: survivorId,
    }),
  );
  renderPage("Buildings");
}

async function workBuilding(buildingId, survivorId) {
  await showMessage(
    await createPostRequest("/api/work", {
      buildingId: buildingId,
      assignedSurvivor: survivorId,
    }),
  );
  renderPage("Buildings");
}
