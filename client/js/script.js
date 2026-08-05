import { renderAchievements } from "./achievements.js";
import { renderBuildings } from "./buildings.js";
import { renderCrafting } from "./craftRecipes.js";
import { renderMissions } from "./missions.js";
import { renderResearch } from "./research.js";
import { renderHeader } from "./resources.js";
import { renderSurvivors } from "./survivor.js";
import { addNewElementToParent, loadAllData, data, fetchData, showMessage, createPostRequest } from "./utils.js";

export async function renderPage(menu) {
  if (!menu) return;
  await loadAllData();
  const root = document.getElementById("root");
  root.innerHTML = "";
  createPopup();
  renderHeader();
  attachHeaderActions();
  switch (menu.toLowerCase()) {
    case "main":
      renderMainMenu(root);
      break;
    case "survivors":
      renderSurvivors(root);
      break;
    case "missions":
      renderMissions(root);
      break;
    case "research":
      renderResearch(root);
      break;
    case "crafting":
      renderCrafting(root);
      break;
    case "buildings":
      renderBuildings(root);
      break;
    case "achievements":
      renderAchievements(root);
      break;
  }
}

function renderMainMenu(root) {
  const menuDiv = addNewElementToParent("div", root, "menu", null);
  const mainMenu = addNewElementToParent("div", menuDiv, "menu-main", null);
  addNewElementToParent("h2", mainMenu, "nav-button", "Survivors", "Survivors");
  addNewElementToParent("h2", mainMenu, "nav-button", "Buildings", "Buildings");
  addNewElementToParent("h2", mainMenu, "nav-button", "Missions", "Missions");
  addNewElementToParent("h2", mainMenu, "nav-button", "Crafting", "Crafting");
  addNewElementToParent("h2", mainMenu, "nav-button", "Research", "Research");
  addNewElementToParent("h2", mainMenu, "nav-button", "New game", "New game");

  const backButton = root.querySelector(".back-button");
  if (backButton) {
    backButton.style.display = "none";
  }

  menuDiv.addEventListener("click", handleClick);
}

function handleClick(event) {
  const menu = event.target.dataset.id;
  if (menu === "Next day") {
    return advanceDay();
  }
  if (menu === "New game"){
    return startNewGame();
  }
  renderPage(menu);
}

window.addEventListener("DOMContentLoaded", loadEvent);

function loadEvent() {
  renderPage("Main");
}

function createPopup() {
  const modal = addNewElementToParent("div", root, "modal", null);
  modal.id = "modal";
  const popup = addNewElementToParent("div", modal, "popup", null);
  const popupHeader = addNewElementToParent("div", popup, "popup-header", null);
  const closeButton = addNewElementToParent("button", popupHeader, "close-button", null);
  closeButton.innerHTML="&times;"
  const popupContent = addNewElementToParent("div", popup, "popup-content", null);
  popupContent.id = "popupContent";
  closeButton.addEventListener("click", () => modal.style.display = "none");
  closeButton.id = "popup-close";
}

function attachHeaderActions() {
  const nextDayButton = document.querySelector(".next-day-button");
  if (nextDayButton) {
    nextDayButton.onclick = advanceDay;
  }
}

async function advanceDay(){
  const dayEvents =  JSON.parse(await createPostRequest("/api/nextday", {}));
  for (event of dayEvents) await showMessage(event.description);
  await loadAllData();
  renderPage("Main");
}

async function startNewGame(){
  const dayEvents =  await createPostRequest("/api/newgame", {});
  await loadAllData();
  renderPage("Main");
}