export default function ClockSpeedControl({ clockSpeed, onChange }) {
  return (
    <div className="clock-speed-control">
      <h3>⏱️ Global Clock Speed</h3>
      <div className="clock-speed-row">
        <input
          type="range"
          min="25"
          max="250"
          step="1"
          value={clockSpeed}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="clock-slider"
        />
        <div className="clock-value-group">
          <input
            type="number"
            className="clock-input"
            min="25"
            max="250"
            value={clockSpeed}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              if (!isNaN(val) && val >= 25 && val <= 250) onChange(val);
            }}
          />
          <span className="clock-unit">%</span>
        </div>
      </div>
      <div className="clock-presets">
        {[50, 100, 150, 200, 250].map((val) => (
          <button
            key={val}
            className={`btn btn-preset ${clockSpeed === val ? "active" : ""}`}
            onClick={() => onChange(val)}
          >
            {val}%
          </button>
        ))}
      </div>
    </div>
  );
}
