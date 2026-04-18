import { formatNumber, formatBuildingCount } from "../utils/calculator";

export default function ProductionResults({ results }) {
  const { productionSteps, rawResources, byproducts, totalPower, buildingCounts, targets } = results;

  // Sort production steps: raw → intermediate → final
  const sortedSteps = [...productionSteps].sort((a, b) => {
    const aIsTarget = targets.some((t) => t.item === a.targetItem);
    const bIsTarget = targets.some((t) => t.item === b.targetItem);
    if (aIsTarget && !bIsTarget) return 1;
    if (!aIsTarget && bIsTarget) return -1;
    return 0;
  });

  // Aggregate buildings by type
  const buildingSummary = {};
  for (const [, data] of Object.entries(buildingCounts)) {
    const bldgName = data.recipe.building;
    if (!buildingSummary[bldgName]) {
      buildingSummary[bldgName] = { count: 0, power: 0 };
    }
    buildingSummary[bldgName].count += data.count;
    buildingSummary[bldgName].power += data.totalPower || 0;
  }

  return (
    <div className="production-results">
      <h2>📊 Production Results</h2>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-icon">⚡</div>
          <div className="card-content">
            <div className="card-value">{formatNumber(totalPower)} MW</div>
            <div className="card-label">Total Power</div>
          </div>
        </div>
        <div className="summary-card">
          <div className="card-icon">🏗️</div>
          <div className="card-content">
            <div className="card-value">
              {formatNumber(
                Object.values(buildingCounts).reduce((sum, d) => sum + Math.ceil(d.count), 0)
              )}
            </div>
            <div className="card-label">Total Buildings</div>
          </div>
        </div>
        <div className="summary-card">
          <div className="card-icon">⛏️</div>
          <div className="card-content">
            <div className="card-value">{Object.keys(rawResources).length}</div>
            <div className="card-label">Raw Resources</div>
          </div>
        </div>
      </div>

      {/* Raw Resources */}
      <div className="result-section">
        <h3>⛏️ Raw Resources Required</h3>
        <div className="resource-grid">
          {Object.entries(rawResources)
            .sort(([, a], [, b]) => b - a)
            .map(([item, perMin]) => (
              <div key={item} className="resource-row">
                <span className="resource-name">{item}</span>
                <span className="resource-rate">{formatNumber(perMin)}/min</span>
              </div>
            ))}
        </div>
      </div>

      {/* Building Summary */}
      <div className="result-section">
        <h3>🏗️ Buildings Summary</h3>
        <div className="building-grid">
          {Object.entries(buildingSummary)
            .sort(([, a], [, b]) => b.count - a.count)
            .map(([bldgName, data]) => (
              <div key={bldgName} className="building-row">
                <span className="building-name">{bldgName}</span>
                <span className="building-count">{Math.ceil(data.count)}×</span>
                <span className="building-power">{formatNumber(data.power)} MW</span>
              </div>
            ))}
        </div>
      </div>

      {/* Production Steps Detail */}
      <div className="result-section">
        <h3>🔧 Production Steps</h3>
        <div className="steps-list">
          {sortedSteps.map((step, idx) => {
            const isTarget = targets.some((t) => t.item === step.targetItem);
            return (
              <div key={step.recipe.id + "-" + idx} className={`step-card ${isTarget ? "step-target" : ""}`}>
                <div className="step-header">
                  <span className="step-building">{step.recipe.building}</span>
                  <span className="step-recipe-name">
                    {step.recipe.name}
                    {step.recipe.isAlternate ? " (Alt)" : ""}
                  </span>
                  <span className="step-count">
                    {formatBuildingCount(step.buildingsNeeded)}
                  </span>
                </div>
                <div className="step-io">
                  <div className="step-inputs">
                    <span className="io-label">Inputs:</span>
                    {step.inputs.map((inp, i) => (
                      <span key={i} className="io-item">
                        {inp.item}: {formatNumber(inp.perMin)}/min
                      </span>
                    ))}
                  </div>
                  <div className="step-arrow">→</div>
                  <div className="step-outputs">
                    <span className="io-label">Outputs:</span>
                    {step.outputs.map((out, i) => (
                      <span
                        key={i}
                        className={`io-item ${isTarget && out.item === step.targetItem ? "io-target" : ""}`}
                      >
                        {out.item}: {formatNumber(out.perMin)}/min
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Byproducts */}
      {Object.keys(byproducts).length > 0 && (
        <div className="result-section">
          <h3>♻️ Byproducts</h3>
          <div className="resource-grid">
            {Object.entries(byproducts).map(([item, perMin]) => (
              <div key={item} className="resource-row byproduct-row">
                <span className="resource-name">{item}</span>
                <span className="resource-rate">+{formatNumber(perMin)}/min</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
