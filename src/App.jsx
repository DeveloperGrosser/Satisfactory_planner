import { useState, useCallback } from "react";
import ItemSelector from "./components/ItemSelector";
import ProductionTargets from "./components/ProductionTargets";
import RecipeSelector from "./components/RecipeSelector";
import ProductionResults from "./components/ProductionResults";
import ClockSpeedControl from "./components/ClockSpeedControl";
import Header from "./components/Header";
import { calculateProduction } from "./utils/calculator";
import "./App.css";

function App() {
  const [targets, setTargets] = useState([]);
  const [recipeOverrides, setRecipeOverrides] = useState({});
  const [clockSpeed, setClockSpeed] = useState(100);
  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const addTarget = useCallback((itemName) => {
    setTargets((prev) => {
      const existing = prev.find((t) => t.item === itemName);
      if (existing) return prev;
      return [...prev, { item: itemName, perMin: 1 }];
    });
  }, []);

  const removeTarget = useCallback((itemName) => {
    setTargets((prev) => prev.filter((t) => t.item !== itemName));
  }, []);

  const updateTargetRate = useCallback((itemName, perMin) => {
    setTargets((prev) =>
      prev.map((t) => (t.item === itemName ? { ...t, perMin: Math.max(0, perMin) } : t))
    );
  }, []);

  const setRecipeOverride = useCallback((itemName, recipeId) => {
    setRecipeOverrides((prev) => ({ ...prev, [itemName]: recipeId }));
  }, []);

  const handleCalculate = useCallback(() => {
    if (targets.length === 0) return;
    const validTargets = targets.filter((t) => t.perMin > 0);
    if (validTargets.length === 0) return;

    const result = calculateProduction(validTargets, recipeOverrides, clockSpeed);
    setResults(result);
    setShowResults(true);
  }, [targets, recipeOverrides, clockSpeed]);

  const handleClear = useCallback(() => {
    setTargets([]);
    setRecipeOverrides({});
    setResults(null);
    setShowResults(false);
  }, []);

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="planner-section">
          <div className="panel panel-input">
            <h2>🎯 Production Targets</h2>
            <p className="panel-description">
              Select the items you want to produce and specify the desired output rate (items/min).
            </p>

            <ItemSelector onSelect={addTarget} selectedItems={targets.map((t) => t.item)} />

            <ProductionTargets
              targets={targets}
              onRemove={removeTarget}
              onUpdateRate={updateTargetRate}
            />

            {targets.length > 0 && (
              <div className="panel recipe-panel">
                <h3>⚙️ Recipe Selection</h3>
                <p className="panel-description">
                  Choose alternate recipes for intermediate products.
                </p>
                <RecipeSelector
                  targets={targets}
                  recipeOverrides={recipeOverrides}
                  onSetRecipe={setRecipeOverride}
                />
              </div>
            )}

            <ClockSpeedControl clockSpeed={clockSpeed} onChange={setClockSpeed} />

            <div className="action-buttons">
              <button className="btn btn-primary" onClick={handleCalculate} disabled={targets.length === 0}>
                🔧 Calculate Production
              </button>
              <button className="btn btn-secondary" onClick={handleClear}>
                🗑️ Clear All
              </button>
            </div>
          </div>

          {showResults && results && (
            <div className="panel panel-results">
              <ProductionResults results={results} recipeOverrides={recipeOverrides} onSetRecipe={setRecipeOverride} onRecalculate={handleCalculate} />
            </div>
          )}
        </div>
      </main>
      <footer className="footer">
        <p>Satisfactory Production Planner — Fan-made tool for planning factory production chains.</p>
        <p>Game data based on Satisfactory 1.0. Not affiliated with Coffee Stain Studios.</p>
      </footer>
    </div>
  );
}

export default App;
