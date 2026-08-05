import { fetchData, data, addNewElementToParent, createPostRequest, selectSurvivor, cancelAssignemnt, showMessage } from "./utils.js";
import { renderPage } from "./script.js";

export function renderCrafting(root) {
  const craftRecipes = document.createElement("div");
  data.craftRecipes.forEach((recipe) => {
    const card = addNewElementToParent(
      "div",
      craftRecipes,
      "craftRecipes-card",
      null,
    );
    card.innerHTML = `
    <h2>${recipe.name}</h2>
    <div>${recipe.description}</div>
    <div>Required Food: ${recipe.costFood}</div>
    <div>Required Wood: ${recipe.costWood}</div>
    <div>Required Stone: ${recipe.costStone}</div>
    <div>Required Metal: ${recipe.costMetal}</div>
    `;
    if (recipe.status === 0){
      const craftButton = addNewElementToParent("button", card, "card-button", "Craft", recipe.id);
      craftButton.addEventListener("click", event => selectSurvivor(event, startCrafting));
    }
    else{
      const cancelButton = addNewElementToParent("button", card, "card-button", "Cancel assignment", recipe.id);
      cancelButton.addEventListener("click", () => cancelAssignemnt(recipe.id, "craftRecipes"));
    }
  });
  root.appendChild(craftRecipes);
}

async function startCrafting(recipeId, survivorId){
  await showMessage(await createPostRequest("/api/craft", {"recipeId":recipeId, "assignedSurvivor":survivorId}));
  renderPage("Crafting");
}
