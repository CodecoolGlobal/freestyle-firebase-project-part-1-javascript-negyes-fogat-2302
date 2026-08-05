import { renderPage } from "./script.js";

export const data = {};

export function addNewElementToParent(tag, parentElement, classList, innerText, dataId = null) {
  const newElement = document.createElement(tag);
  newElement.innerText = innerText;
  newElement.classList.add(...classList.split(' '));
  parentElement.insertAdjacentElement("beforeend", newElement);
  if (dataId) newElement.dataset.id = dataId;
  return newElement;
}

async function loadSurvivors() {
  data.survivors = await fetchData("/api/survivors");
}

async function loadCraftRecipes() {
  data.craftRecipes = await fetchData("/api/craftRecipes");
}

async function loadAchievements() {
  data.achievements = await fetchData("/api/achievements");
}

async function loadItems() {
  data.items = await fetchData("/api/items");
}

async function loadMissions() {
  data.missions = await fetchData("/api/missions");
}

async function loadResearch() {
  data.researches = await fetchData("/api/research");
}

async function loadBuildings() {
  data.buildings = await fetchData("/api/buildings");
}

async function loadvehicles() {
  data.vehicles = await fetchData("/api/vehicles");
}

async function loadResources() {
  data.resources = await fetchData("/api/resources");
}

async function loadDayCount() {
  data.currentDay = await fetchData("/api/currentday");
}

export async function loadAllData(){
  await Promise.all([loadAchievements(), loadBuildings(), loadCraftRecipes(), loadDayCount(), loadItems(), loadMissions(), loadResearch(), loadResources(), loadSurvivors(), loadvehicles()])
}

export async function fetchData(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch data", error.message);
  }
}

export async function createPostRequest(url, body) {
  try {
    const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });
    const data = await response.text();
    await loadAllData();
    return data;
  } catch (error) {
    console.error("Failed to fetch data", error.message);
  }
}

export function selectSurvivor(event, callbackFunction, ...additionalArgs){
  const modal = document.getElementById("modal");
  modal.style.display = "block";
  const popupContent = document.getElementById("popupContent")
  popupContent.textContent = "";
  data.survivors.filter(survivor => survivor.status === "Idle").forEach(survivor => {
    const card = addNewElementToParent("div", popupContent, "popup-survivor-card", null);
    card.innerHTML = `
    <h2>${survivor.name}</h2>
    <div>Role: ${survivor.role}</div>
    <div>Health: ${survivor.health}</div>
    <div>Energy: ${survivor.energy}</div>
    `;
    const selectButton = addNewElementToParent("button", card, "select-button", "Select", survivor.id);
    selectButton.addEventListener("click", () => callbackFunction(Number(event.target.dataset.id), survivor.id, ...additionalArgs));
  })
}

export async function doRepair(targetId, survivorId, category){
  await showMessage(await createPostRequest("/api/repair", {"targetId":targetId, "assignedSurvivor":survivorId, "category":category}));
  renderPage(category);
}

export async function cancelAssignemnt(targetId, category){
  await showMessage(await createPostRequest("/api/cancel", {"targetId":targetId, "category":category}));
  renderPage(category === "craftRecipes" ? "crafting" : category);
}

export async function showMessage(message){
  document.getElementById("modal").style.display = "block"
  document.getElementById("popupContent").textContent = message;
  await new Promise((resolve) =>{
    document.getElementById("popup-close").addEventListener("click", resolve);
  });
}