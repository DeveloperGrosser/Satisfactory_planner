import { useMemo } from "react";
import { buildRecipeIndex, RAW_RESOURCES } from "../data/gameData";

/**
 * Recursively collect all intermediate items needed for the given targets.
 */
function collectIntermediateItems(targets, recipeOverrides, visited = new Set()) {
  const recipeIndex = buildRecipeIndex();
  const items = [];

  for (const target of targets) {
    if (visited.has(target.item)) continue;
    if (RAW_RESOURCES.includes(target.item)) continue;
    visited.add(target.item);

    const recipes = recipeIndex[target.item] || [];
    if (recipes.length <= 1) {
      // Still need to recurse into inputs
      const recipe = recipes[0];
      if (recipe) {
        const subTargets = recipe.inputs.map((inp) => ({ item: inp.item }));
        items.push(...collectIntermediateItems(subTargets, recipeOverrides, visited));
      }
      continue;
    }

    // Multiple recipes available - add to list
    items.push({
      item: target.item,
      recipes,
    });

    // Recurse into the selected recipe's inputs
    const overrideId = recipeOverrides[target.item];
    let selectedRecipe = overrideId
      ? recipes.find((r) => r.id === overrideId)
      : recipes.find((r) => r.isDefault) || recipes[0];

    if (selectedRecipe) {
      const subTargets = selectedRecipe.inputs.map((inp) => ({ item: inp.item }));
      items.push(...collectIntermediateItems(subTargets, recipeOverrides, visited));
    }
  }

  return items;
}

export default function RecipeSelector({ targets, recipeOverrides, onSetRecipe }) {
  const intermediateItems = useMemo(
    () => collectIntermediateItems(targets, recipeOverrides),
    [targets, recipeOverrides]
  );

  if (intermediateItems.length === 0) {
    return <p className="muted">No alternate recipes available for current targets.</p>;
  }

  return (
    <div className="recipe-selector">
      {intermediateItems.map(({ item, recipes }) => {
        const selectedId = recipeOverrides[item] || recipes.find((r) => r.isDefault)?.id || recipes[0]?.id;
        return (
          <div key={item} className="recipe-row">
            <label className="recipe-label">{item}</label>
            <select
              className="recipe-select"
              value={selectedId}
              onChange={(e) => onSetRecipe(item, e.target.value)}
            >
              {recipes.map((recipe) => (
                <option key={recipe.id} value={recipe.id}>
                  {recipe.name}
                  {recipe.isAlternate ? " (Alt)" : " (Default)"}
                  {" — "}
                  {recipe.building}
                </option>
              ))}
            </select>
          </div>
        );
      })}
    </div>
  );
}
