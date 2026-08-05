import { type } from "os";
import { data, addResources, getIdleSurvivors } from "./server.js";
let watchTowerBuff;
let dayEvents;
//get ressources from buildings

//vkinek dolgoznia kell a farmon (click for repeated work)
// addon: role should get more ressource for working on smth

//kitalalni mennyi ressourcet kapunk (szint és research függő)

export function resolveNextDay() {
  watchTowerBuff = 0;
  dayEvents = []
  resolveAllBuildingsWork();
  resolveAllMissions();
  resolveAllMiscBuildingOps();
  resolveCrafting();
  resolveResearch();
  performFoodUpkeep();
  killSurvivors();
  if (checkForGameOver()) return dayEvents;
  if (Math.random() < 0.2) doRandomEvent();
  data.currentDay++;
  return dayEvents;
}

function resolveAllBuildingsWork() {
  //in use buildings
  data.buildings
    .filter((building) => building.status === "In use")
    .forEach((building) => {
      building.status = 0;
      resolveBuildingWork(building);
    });
}

function resolveBuildingWork(building) {
  const worker = data.survivors.find(
    (survivor) => building.assignedSurvivor === survivor.id,
  );
  worker.status = "Idle";
  worker.energy = Math.max(0, worker.energy - 10);
  switch (building.name) {
    case "Headquarters":
      worker.energy += 10 * building.level;
      break;
    case "Farm":
      addResources({ food: 10 * building.level * data.research[0].completed ? 1.25 : 1});
      break;
    case "Lumber Mill":
      addResources({ wood: 10 * building.level * data.research[3].completed ? 1.25 : 1 });
      break;
    case "Quarry":
      addResources({ stone: 10 * building.level * data.research[4].completed ? 1.25 : 1 });
      break;
    case "Hospital":
      const firstAidKitItem = data.items.find(item => item.name === "First Aid Kit");
      if (firstAidKitItem.quantity > 0){
        worker.health += 20 * building.level;
        firstAidKitItem.quantity--;
      }
      else{
        worker.health += 10 * building.level;
      }
      break;
    case "Watch Tower":
      watchTowerBuff = 0.05 * building.level;
      break;
  }
  building.condition -= Math.floor(Math.random() * 5 + 3)
}

function resolveAllMissions() {
  data.missions
    .filter((mission) => mission.status === "Ongoing")
    .forEach((mission) => {
      mission.counter += 1;
      if (mission.counter === mission.duration) {
        resolveMission(mission);
      }
    });
}

function resolveMission(mission) {
  //"Easy" "Medium" "Hard"
  const worker = data.survivors.find(
    (survivor) => mission.assignedSurvivor === survivor.id,
  );
  worker.status = "Idle";
  worker.energy = Math.max(0, worker.energy - 40);
  mission.status = 0;
  let successRate;
  if (mission.difficulty === "Easy") {
    successRate = 0.9;
  } else if (mission.difficulty === "Medium") {
    successRate = 0.7;
  } else if (mission.difficulty === "Hard") {
    successRate = 0.5;
  } else if (mission.difficulty === "ULTRAPRO") {
    successRate = 0.01;
  }
  if (Math.random() - watchTowerBuff < successRate){
    addResources({
        food: mission.rewardFood,
        wood: mission.rewardWood,
        stone: mission.rewardStone,
        metal: mission.rewardMetal,
    });
    dayEvents.push[{description:`${mission.name} successful!`, type:"Positive"}]
  } else {
    worker.health -= 10;
    dayEvents.push[{description:`${mission.name} failed!`, type:"Negative"}]
  }

  if (Math.random() < 0.2){
    const unfoundSurvivors = data.survivors.filter(survivor => survivor.status === "Unfound");
    if (unfoundSurvivors.length > 0){
      unfoundSurvivors[Math.floor(Math.random() * unfoundSurvivors.length)].status = "Idle";
      dayEvents.push({description:"A new survivor has been found!", type:"Positive"})
    }
  }
  else if (Math.random() < 0.4){
    const unfoundVehicles = data.vehicles.filter(vehicle => vehicle.available === false);
    if (unfoundVehicles.length > 0){
      unfoundVehicles[Math.floor(Math.random() * unfoundVehicles.length)].available = true;
      dayEvents.push({description:"A new vehicle has been found!", type:"Positive"})
    }
  }

}

function performFoodUpkeep(){
  const kitchen = data.buildings.find(building => building.name === "Kitchen");
  const cook = data.survivors.find(survivor => survivor.role === "Cook");
  let foodToConsume
  if (kitchen.level && kitchen.status === 0){
    foodToConsume = getIdleSurvivors().length * ( 15 - (kitchen.level + Number(cook.status === "Idle")))
  }
  else{
    foodToConsume = getIdleSurvivors().length * 15;
  }
  if (foodToConsume > data.resources.food){
    data.resources.food = 0;
    const emergencyRationItem = data.items.find(item => item.name === "Emergency Rations");
    if (emergencyRationItem.quantity > 0){
      emergencyRationItem.quantity--;
      dayEvents.push({description:"Starvation prevented by emergency rations!", type:"Neutral"})
    }
    else{
      const hungerDamage = (foodToConsume - data.resources.food)/getIdleSurvivors().length;
      data.survivors.filter(survivor => survivor.status === "Idle").map(survivor => survivor.health = Math.max(0, survivor.health - hungerDamage));
      dayEvents.push({description:"Survivors starving!", type:"Negative"})
    }    
  }
  else{
    addResources({food:-foodToConsume});
  }
}

function killSurvivors(){
  data.survivors.forEach(survivor => {
    if (survivor.health < 1){
      survivor.status = "Dead";
      dayEvents.push({description: `${survivor.name} has died!`, type:"Negative"});
    }
  })
}

function checkForGameOver(){
  if (getIdleSurvivors().length === 0){
    dayEvents = [{description: "GAME OVER!", type:"Negative"}];
    return true;
  }
  return false;
}

function resolveAllMiscBuildingOps(){
  data.buildings
    .filter((building) => building.status !== 0 && building.status !== "Broken")
    .forEach((building) => {
      resolveMiscBuildingOp(building);
    });
}

function resolveMiscBuildingOp(building){
  const worker = data.survivors.find(
    (survivor) => building.assignedSurvivor === survivor.id,
  );
  worker.status = "Idle";
  switch (building.status){
    case "Under repair":
      const repairKitItem = data.items.find(item => item.name === "Repair Kit");
      if (repairKitItem.quantity > 0){
        building.condition += 60;
        repairKitItem.quantity--;
      }
      else{
        building.condition += 30;
      }    
      break;
    case "Upgrading":
      building.level++;
      break;
  }
  building.status = 0;
}

function resolveCrafting(){
  data.craftRecipes.filter(recipe => recipe.status === "Crafting").forEach(recipe => {
    data.items.find(item => item.name === recipe.name).quantity++
    data.survivors.find(survivor => survivor.id === recipe.assignedSurvivor).status = "Idle";
    recipe.status = 0;
  })
}

function resolveResearch(){
  data.research.filter(research => research.status === "Ongoing").forEach(research => {
    research.completed = true;
    data.survivors.find(survivor => survivor.id === research.assignedSurvivor).status = "Idle";
    research.status = 0;
  })
}

function doRandomEvent(){
  const eventIndex = Math.floor(Math.random() * data.events.length);
  const event = data.events[eventIndex];
  dayEvents.push({description:`${event.title}!\n${event.description}`, type:event.type});
  addResources(event.effect)
}