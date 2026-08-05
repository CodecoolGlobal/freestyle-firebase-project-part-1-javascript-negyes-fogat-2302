import { fetchData, data, addNewElementToParent } from "./utils.js";
import { addVehiclesToInventory } from "./vehicles.js";
import { renderPage } from "./script.js";

export function renderHeader() {
  const root = document.getElementById("root");
  const header = addNewElementToParent("div", root, "header", null);

  const leftColumn = addNewElementToParent("div", header, "header-left", null);
  const card = addNewElementToParent("div", leftColumn, "header-card", null);
  card.innerHTML = ` 
    <div>🍖: ${data.resources.food}</div>
    <div>🌳: ${data.resources.wood}</div>
    <div>🗻: ${data.resources.stone}</div>
    <div>⚙️: ${data.resources.metal}</div>`;
  const headerMeta = addNewElementToParent("div", leftColumn, "header-meta", null);
  addNewElementToParent("span", headerMeta, "day-count", `Day ${data.currentDay}`);
  addNewElementToParent("button", headerMeta, "next-day-button", "Next day");

  const rightColumn = addNewElementToParent("div", header, "header-actions", null);
  const backButton = addNewElementToParent(
    "button",
    rightColumn,
    "back-button",
    "Back",
  );
  const inventoryButton = addNewElementToParent(
    "button",
    rightColumn,
    "inventory-card",
    "Vehicles and items",
  );

  inventoryButton.addEventListener("click", showInventory);
  backButton.addEventListener("click", () => {
    renderPage("Main");
  });
}

function showInventory() {
  const modal = document.getElementById("modal");
  modal.style.display = "block";
  const popupContent = document.getElementById("popupContent")
  popupContent.innerHTML = `
    <h2> Inventory<h2>`;
  addVehiclesToInventory(popupContent);
}
