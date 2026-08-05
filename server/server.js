import express from "express";
import { readFileSync, writeFileSync } from "fs";
import { writeFile } from "fs/promises";
import path from "path";
import url from "url";
import { resolveNextDay } from "./nextday.js";
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 4000;

export let data = JSON.parse(readFileSync(path.join("server", `data.json`)));

app.use(express.static(path.join(__dirname, "..", "client")));

app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.get("/api/survivors", (req, res) => {
  res.json(data.survivors);
});

app.get("/api/survivors/:id", (req, res) => {
  const id = Number(req.params.id);

  const survivor = data.survivors.find((survivor) => survivor.id === id);

  if (!survivor) {
    return res.status(404).json({
      message: "Survivor not found",
    });
  }
  res.json(survivor);
});

app.get("/api/buildings", (req, res) => {
  res.json(data.buildings);
});

app.get("/api/resources", (req, res) => {
  res.json(data.resources);
});

app.get("/api/missions", (req, res) => {
  res.json(data.missions);
});

app.get("/api/events", (req, res) => {
  res.json(data.events);
});

app.get("/api/events/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * data.events.length);
  res.json(data.events[randomIndex]);
});

app.get("/api/craftRecipes", (req, res) => {
  res.json(data.craftRecipes);
});

app.get("/api/vehicles", (req, res) => {
  res.json(data.vehicles);
});

app.get("/api/research", (req, res) => {
  res.json(data.research);
});

app.get("/api/settings", (req, res) => {
  res.json(data.settings);
});

app.get("/api/achievements", (req, res) => {
  res.json(data.achievements);
});

app.get("/api/items", (req, res) => {
  res.json(data.items);
});

app.get("/api/main", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "client", "index.html"));
});

app.post("/api/build", (req, res) => {
  const requestBody = req.body;
  const targetBuilding = data.buildings.find(
    (building) => building.id === requestBody.buildingId,
  );
  if (!targetBuilding) return res.status(200).send("Building not found");
  if (targetBuilding.status && targetBuilding.status !== 0)
    return res.status(200).send("Building is in use");
  if (!hasEnoughResources(targetBuilding))
    return res.status(200).send("Not enough resources");
  if (!getIdleSurvivors().includes(requestBody.assignedSurvivor))
    return res.status(200).send("Survivor unavailable");
  data.survivors.find(
    (survivor) => survivor.id === requestBody.assignedSurvivor,
  ).status = "Constructing";
  targetBuilding.status = "Upgrading";
  targetBuilding.assignedSurvivor = requestBody.assignedSurvivor;
  addResources({
    food: -targetBuilding.costFood,
    wood: -targetBuilding.costWood,
    stone: -targetBuilding.costStone,
    metal: -targetBuilding.costMetal,
  });
  res.status(200).send("Construction started!");
});

app.post("/api/craft", (req, res) => {
  const requestBody = req.body;
  const targetItem = data.craftRecipes.find(
    (crafting) => crafting.id === requestBody.recipeId,
  );
  if (!targetItem) return res.status(200).send("Crafting recipe not found");
  if (!hasEnoughResources(targetItem))
    return res.status(200).send("Not enough resources");
  if (!getIdleSurvivors().includes(requestBody.assignedSurvivor))
    return res.status(200).send("Survivor unavailable");
  data.survivors.find(
    (survivor) => survivor.id === requestBody.assignedSurvivor,
  ).status = "Crafting";
  targetItem.status = "Crafting";
  targetItem.assignedSurvivor = requestBody.assignedSurvivor;
  addResources({
    food: -targetItem.costFood,
    wood: -targetItem.costWood,
    stone: -targetItem.costStone,
    metal: -targetItem.costMetal,
  });
  res.status(200).send("Crafting started!");
});

app.post("/api/mission", (req, res) => {
  const requestBody = req.body;
  const mission = data.missions.find(
    (mission) => mission.id === requestBody.missionId,
  );
  const assignedSurvivor = data.survivors.find(
    (survivor) => survivor.id === requestBody.assignedSurvivor,
  );
  if (!mission) return res.status(200).send("Mission not found");
  if (mission.status !== 0) return res.status(200).send("Mission already underway");
  if (!getIdleSurvivors().includes(requestBody.assignedSurvivor))
    return res.status(200).send("Survivor unavailable");
  if (assignedSurvivor.energy < 10) return res.status(200).send("Not enough energy");
  assignedSurvivor.status = "On a Mission";
  mission.status = "Ongoing";
  mission.counter = 0;
  mission.assignedSurvivor = requestBody.assignedSurvivor;
  res.status(200).send("Mission started!");
});

app.post("/api/research", (req, res) => {
  const requestBody = req.body;
  const research = data.research.find(
    (research) => research.id === requestBody.researchId,
  );
  if (!research) return res.status(200).send("Research not found");
  if (!hasEnoughResources(research))
    return res.status(200).send("Not enough resources");
  if (research.status !== 0) return res.status(200).send("Research already underway");
  if (!getIdleSurvivors().includes(requestBody.assignedSurvivor))
    return res.status(200).send("Survivor unavailable");
  data.survivors.find(
    (survivor) => survivor.id === requestBody.assignedSurvivor,
  ).status = "Doing Research";
  research.status = "Ongoing";
  research.assignedSurvivor = requestBody.assignedSurvivor;
  addResources({
    food: -research.costFood,
    wood: -research.costWood,
    stone: -research.costStone,
    metal: -research.costMetal,
  });
  res.status(200).send("Research started!");
});

app.post("/api/work", (req, res) => {
  const requestBody = req.body;
  const targetBuilding = data.buildings.find(
    (building) => building.id === requestBody.buildingId,
  );
  const assignedSurvivor = data.survivors.find(
    (survivor) => survivor.id === requestBody.assignedSurvivor,
  );
  if (!targetBuilding) return res.status(200).send("Building not found");
  if (targetBuilding.status && targetBuilding.status !== 0)
    return res.status(200).send("Building is in use");
  if (!getIdleSurvivors().includes(requestBody.assignedSurvivor))
    return res.status(200).send("Survivor unavailable");
  if (assignedSurvivor.energy < 10) return res.status(200).send("Not enough energy");
  assignedSurvivor.status = "Working";
  targetBuilding.status = "In use";
  targetBuilding.assignedSurvivor = requestBody.assignedSurvivor;
  res.status(200).send("Survivor put to work!");
});

app.post("/api/repair", (req, res) => {
  const requestBody = req.body;
  let target;
  if (requestBody.category === "buildings") target = data.buildings.find((building) => building.id === requestBody.targetId);
  else target = data.vehicles.find((vehicle) => vehicle.id === requestBody.targetId);
  if (!target) return res.status(200).send(`${requestBody.category === "buildings" ? "Building" : "Vehicle"} not found`);
  if (target.status && target.status !== 0)
    return res.status(200).send("Building is in use");
  if (!getIdleSurvivors().includes(requestBody.assignedSurvivor))
    return res.status(200).send("Survivor unavailable");
  data.survivors.find(
    (survivor) => survivor.id === requestBody.assignedSurvivor,
  ).status = "Repairing";
  target.status = "Under repair";
  target.assignedSurvivor = requestBody.assignedSurvivor;
  res.status(200).send("Repairs started!");
});

app.post("/api/cancel", (req, res) => {
  const requestBody = req.body;
  const target = data[requestBody.category].find(element => element.id === requestBody.targetId);  
  if (!target) return res.status(200).send(`Assignment not found`);
  if (target.status === "Broken" || target.status === 0) return res.status(200).send("No ongoing assignment")
  const targetSurvivor = data.survivors.find((survivor) => survivor.id === target.assignedSurvivor);
  targetSurvivor.status = "Idle"
  target.status = 0;
  target.assignedSurvivor = null;
  res.status(200).send("Assignment cancelled!");
});

function hasEnoughResources(target) {
  return (
    target.costFood <= data.resources.food &&
    target.costWood <= data.resources.wood &&
    target.costStone <= data.resources.stone &&
    target.costMetal <= data.resources.metal
  );
}

app.post("/api/nextday", (req, res) => {
  const events = resolveNextDay();
  res.status(200).json(events);
  console.log(data.currentDay)
  saveGame();
})

app.get("/api/currentday", (req, res) =>{
  res.json(data.currentDay);
})

app.post("/api/newgame", (req, res) =>{
  data = JSON.parse(readFileSync(path.join("server", `initial-state.json`)));
  saveGame();
  return res.status(200).send("Game reset!");
})

export function addResources(resources) {
  const warehouse = data.buildings.find(building => building.id === 8);
  if (resources.food) data.resources.food = Math.max(0, Math.min(data.resources.food + resources.food, (warehouse.level + 1) * 100));
  if (resources.wood) data.resources.wood = Math.max(0, Math.min(data.resources.wood + resources.wood, (warehouse.level + 1) * 100));
  if (resources.stone) data.resources.stone = Math.max(0, Math.min(data.resources.stone + resources.stone, (warehouse.level + 1) * 100));
  if (resources.metal) data.resources.metal = Math.max(0, Math.min(data.resources.metal + resources.metal, (warehouse.level + 1) * 100));
}

export function getIdleSurvivors() {
  const idleSurvivors = data.survivors.filter(
    (survivor) => survivor.status === "Idle",
  );
  return idleSurvivors.map((survivor) => survivor.id);
}

function saveGame(){
  writeFileSync(path.join("server", "data.json"), JSON.stringify(data), {encoding:"utf-8", flag:"w"});
}