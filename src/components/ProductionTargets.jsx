export default function ProductionTargets({ targets, onRemove, onUpdateRate }) {
  if (targets.length === 0) {
    return (
      <div className="empty-targets">
        <p>No production targets set. Search and select items above to get started.</p>
      </div>
    );
  }

  return (
    <div className="production-targets">
      {targets.map((target) => (
        <div key={target.item} className="target-row">
          <span className="target-name">{target.item}</span>
          <div className="target-rate-control">
            <button
              className="btn btn-small"
              onClick={() => onUpdateRate(target.item, target.perMin - 1)}
              disabled={target.perMin <= 1}
            >
              −
            </button>
            <input
              type="number"
              className="rate-input"
              value={target.perMin}
              min="0.1"
              step="1"
              onChange={(e) => onUpdateRate(target.item, parseFloat(e.target.value) || 0)}
            />
            <button
              className="btn btn-small"
              onClick={() => onUpdateRate(target.item, target.perMin + 1)}
            >
              +
            </button>
            <span className="rate-unit">/min</span>
          </div>
          <button className="btn btn-remove" onClick={() => onRemove(target.item)} title="Remove">
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
