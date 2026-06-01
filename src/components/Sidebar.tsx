import { useState } from 'react';
import { ThrowParams } from '../types';

interface Props {
  onSimulate: (params: ThrowParams) => void;
  onReset: () => void;
}

export default function Sidebar({ onSimulate, onReset }: Props) {
  const [v0, setV0] = useState(20);
  const [alpha, setAlpha] = useState(45);
  const [k, setK] = useState(0);

  function clamp(val: number, min: number, max: number) {
    return Math.min(max, Math.max(min, val));
  }

  return (
    <aside className="sidebar">
      <h1>Schräger Wurf</h1>

      <div className="param-group">
        <label>Anfangsgeschwindigkeit v₀</label>
        <div className="param-row">
          <input
            type="range"
            min={1}
            max={100}
            step={1}
            value={v0}
            onChange={e => setV0(Number(e.target.value))}
          />
          <input
            type="number"
            className="num-input"
            min={1}
            max={100}
            value={v0}
            onChange={e => setV0(clamp(Number(e.target.value), 1, 100))}
          />
          <span className="unit">m/s</span>
        </div>
      </div>

      <div className="param-group">
        <label>Abwurfwinkel α</label>
        <div className="param-row">
          <input
            type="range"
            min={1}
            max={89}
            step={1}
            value={alpha}
            onChange={e => setAlpha(Number(e.target.value))}
          />
          <input
            type="number"
            className="num-input"
            min={1}
            max={89}
            value={alpha}
            onChange={e => setAlpha(clamp(Number(e.target.value), 1, 89))}
          />
          <span className="unit">°</span>
        </div>
      </div>

      <div className="param-group">
        <label>Luftwiderstand k</label>
        <div className="param-row">
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={k}
            onChange={e => setK(Number(e.target.value))}
          />
          <input
            type="number"
            className="num-input"
            min={0}
            max={1}
            step={0.01}
            value={k}
            onChange={e => setK(clamp(Number(e.target.value), 0, 1))}
          />
          <span className="unit">s⁻¹</span>
        </div>
      </div>

      <button className="btn-simulate" onClick={() => onSimulate({ v0, alpha, k })}>
        Wurf simulieren
      </button>

      <button className="btn-reset" onClick={onReset}>
        Alle Daten resetten
      </button>
    </aside>
  );
}
