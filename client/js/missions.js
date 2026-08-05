import { fetchData, data, addNewElementToParent, createPostRequest, selectSurvivor, cancelAssignemnt, showMessage } from "./utils.js";
import { renderPage } from "./script.js";

export function renderMissions(root) {
  const missions = document.createElement("div");
  data.missions.forEach((mission) => {
    const card = addNewElementToParent("div", missions, "mission-card", null);
    card.innerHTML = `
    <h2>${mission.name}</h2>
    <div>Difficulty: ${mission.difficulty}</div>
    <div>Duration: ${mission.duration} days</div>
    <div>Food reward: ${mission.rewardFood}</div>
    <div>Wood reward: ${mission.rewardWood}</div>
    <div>Stone reward: ${mission.rewardStone}</div>
    <div>Metal reward: ${mission.rewardMetal}</div>
    `;
    if(mission.status === 0){
      const missionButton = addNewElementToParent("button", card, "card-button", "Go on Mission", mission.id);
      missionButton.addEventListener("click", event => selectSurvivor(event, goOnMission));
    }
    else{
      const cancelButton = addNewElementToParent("button", card, "card-button", "Cancel assignment", mission.id);
      cancelButton.addEventListener("click", () => cancelAssignemnt(mission.id, "missions"));
    }
  });
  root.appendChild(missions);
}

async function goOnMission(missionId, survivorId){
  await showMessage (await createPostRequest("/api/mission", {"missionId":missionId, "assignedSurvivor":survivorId}));
  renderPage("Missions");
}