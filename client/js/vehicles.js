import { data, addNewElementToParent, selectSurvivor, doRepair, cancelAssignemnt } from "./utils.js";

export function addVehiclesToInventory(popupContent){
    const availableVehicles = data.vehicles.filter(
    (vehicle) => vehicle.available,
  );
  availableVehicles.forEach((vehicle) => {
    const vehicleCard = addNewElementToParent("div", popupContent, "vehicle-card");
    vehicleCard.innerHTML = `
    <div>Name: ${vehicle.name}</div>
    <div>Fuel: ${vehicle.fuel}</div>
    <div>Mission bonus: ${vehicle.missionBonusPercent}%</div>`;
    if ((vehicle.status === 0 && vehicle.condition < 50) || vehicle.status === "Broken" ){
        const repairButton = addNewElementToParent("button", card, "card-button", "Repair", vehicle.id);
        repairButton.addEventListener("click", event => selectSurvivor(event, doRepair, "vehicles"));
    }
    else if (vehicle.status === "Under repair"){
      const cancelButton = addNewElementToParent("button", card, "card-button", "Cancel assignment", vehicle.id);
      cancelButton.addEventListener("click", () => cancelAssignemnt(vehicle.id, "vehicles"));
    }
  });
}