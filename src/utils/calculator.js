/**
 * Production Calculator Engine
 * Resolves the full production chain for a given target item and rate,
 * accounting for selected recipes, overclock, and byproducts.
 */

import { BUILDINGS, RAW_RESOURCES, buildRecipeIndex } from "../data/gameData";

/**
 * Calculate the full production plan.
 *
 * @param {Array<{item: string, perMin: number}>} targets - Desired outputs
 * @param {Object<string, string>} recipeOverrides - Map of item name → recipe id
 * @param {number} globalClock - Global clock speed percentage (25-250), default 100
 * @returns {Object} Production plan
 */
export function calculateProduction(targets, recipeOverrides = {}, globalClock = 100) {
  const recipeIndex = buildRecipeIndex();
  const clockMultiplier = globalClock / 100;

  const rawResources = {};     // item → total perMin needed
  const buildingCounts = {};   // recipe id → { recipe, count, clockSpeed }
  const productionSteps = [];  // ordered steps
  const byproducts = {};       // item → excess perMin

  // Resolve production for each target
  function resolveItem(item, perMin) {
    if (RAW_RESOURCES.includes(item)) {
      rawResources[item] = (rawResources[item] || 0) + perMin;
      return;
    }

    const overrideId = recipeOverrides[item];
    const recipes = recipeIndex[item] || [];
    let recipe = null;

    if (overrideId) {
      recipe = recipes.find((r) => r.id === overrideId);
    }
    if (!recipe) {
      recipe = recipes.find((r) => r.isDefault) || recipes[0];
    }

    if (!recipe) {
      rawResources[item] = (rawResources[item] || 0) + perMin;
      return;
    }

    const outputEntry = recipe.outputs.find((o) => o.item === item);
    if (!outputEntry) return;

    const effectiveOutputRate = outputEntry.perMin * clockMultiplier;
    const buildingsNeeded = perMin / effectiveOutputRate;

    // Track building
    if (buildingCounts[recipe.id]) {
      buildingCounts[recipe.id].count += buildingsNeeded;
    } else {
      buildingCounts[recipe.id] = {
        recipe,
        count: buildingsNeeded,
        clockSpeed: globalClock,
      };
    }

    // Calculate byproducts
    for (const output of recipe.outputs) {
      if (output.item !== item) {
        const byproductRate = output.perMin * buildingsNeeded;
        byproducts[output.item] = (byproducts[output.item] || 0) + byproductRate;
      }
    }

    // Add production step
    productionSteps.push({
      recipe,
      buildingsNeeded,
      targetItem: item,
      targetRate: perMin,
      inputs: recipe.inputs.map((inp) => ({
        item: inp.item,
        perMin: inp.perMin * buildingsNeeded,
      })),
      outputs: recipe.outputs.map((out) => ({
        item: out.item,
        perMin: out.perMin * buildingsNeeded,
      })),
    });

    // Recurse into inputs
    for (const input of recipe.inputs) {
      const inputRate = input.perMin * buildingsNeeded;
      resolveItem(input.item, inputRate);
    }
  }

  // Process each target
  for (const target of targets) {
    resolveItem(target.item, target.perMin);
  }

  // Calculate total power
  let totalPower = 0;
  for (const [, data] of Object.entries(buildingCounts)) {
    const building = BUILDINGS[data.recipe.building];
    if (building) {
      // Power scales with clock speed: P = P_base * (clock/100)^1.321928
      const clockRatio = data.clockSpeed / 100;
      const powerPerBuilding = building.power * Math.pow(clockRatio, 1.321928);
      const totalBuildingPower = powerPerBuilding * data.count;
      totalPower += totalBuildingPower;
      data.powerPerBuilding = powerPerBuilding;
      data.totalPower = totalBuildingPower;
    }
  }

  // Merge duplicate production steps
  const mergedSteps = {};
  for (const step of productionSteps) {
    if (mergedSteps[step.recipe.id]) {
      mergedSteps[step.recipe.id].buildingsNeeded += step.buildingsNeeded;
      mergedSteps[step.recipe.id].targetRate += step.targetRate;
      for (let i = 0; i < step.inputs.length; i++) {
        mergedSteps[step.recipe.id].inputs[i].perMin += step.inputs[i].perMin;
      }
      for (let i = 0; i < step.outputs.length; i++) {
        mergedSteps[step.recipe.id].outputs[i].perMin += step.outputs[i].perMin;
      }
    } else {
      mergedSteps[step.recipe.id] = { ...step };
    }
  }

  return {
    targets,
    productionSteps: Object.values(mergedSteps),
    buildingCounts,
    rawResources,
    byproducts,
    totalPower,
    clockSpeed: globalClock,
  };
}

/**
 * Format a number to a clean display string.
 */
export function formatNumber(num) {
  if (num === 0) return "0";
  if (Number.isInteger(num)) return num.toString();
  if (Math.abs(num) < 0.01) return num.toExponential(2);
  return parseFloat(num.toFixed(4)).toString();
}

/**
 * Calculate building count display (e.g., "3.5" → "4 buildings (3 at 100% + 1 at 50%)")
 */
export function formatBuildingCount(count) {
  if (count <= 0) return "0";
  const fullBuildings = Math.floor(count);
  const partialPercent = Math.round((count - fullBuildings) * 100);

  if (partialPercent === 0) {
    return `${fullBuildings}`;
  }

  if (fullBuildings === 0) {
    return `1 @ ${partialPercent}%`;
  }

  return `${fullBuildings + 1} (${fullBuildings} @ 100% + 1 @ ${partialPercent}%)`;
}
