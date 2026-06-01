import { useState } from 'react';
import { SimulationParams } from '../types/simulation';

interface Props {
  onSimulate: (params: SimulationParams) => void;
  onReset: () => void;
}

export default function Sidebar({ onSimulate, onReset }: Props) {
  const [v0, setV0] = useState(20);
  const [alpha, setAlpha] = useState(45);
  const [k, setK] = useState(0);

  function clamp(val: number, min: number, max: number) {
    return Math.min(max, Math.max(min, isNaN(val) ? min : val));
  }

  return (
    <aside className="w-[280px] min-w-[280px] bg-[#1e2128] text-gray-300 flex flex-col gap-5 px-5 py-6 overflow-y-auto">
      <h1 className="text-white font-bold text-[17px] tracking-tight">Schräger Wurf</h1>

      {/* v0 */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
          Anfangsgeschwindigkeit v₀
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range" min={1} max={100} step={1} value={v0}
            className="flex-1 accent-blue-400 cursor-pointer"
            onChange={e => setV0(Number(e.target.value))}
          />
          <input
            type="number" min={1} max={100} value={v0}
            className="w-[58px] px-1.5 py-1 text-right text-sm bg-[#2d3239] border border-gray-700 rounded text-white focus:outline-none focus:border-blue-400"
            onChange={e => setV0(clamp(Number(e.target.value), 1, 100))}
          />
          <span className="text-xs text-gray-500 min-w-[28px]">m/s</span>
        </div>
      </div>

      {/* alpha */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
          Abwurfwinkel α
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range" min={1} max={89} step={1} value={alpha}
            className="flex-1 accent-blue-400 cursor-pointer"
            onChange={e => setAlpha(Number(e.target.value))}
          />
          <input
            type="number" min={1} max={89} value={alpha}
            className="w-[58px] px-1.5 py-1 text-right text-sm bg-[#2d3239] border border-gray-700 rounded text-white focus:outline-none focus:border-blue-400"
            onChange={e => setAlpha(clamp(Number(e.target.value), 1, 89))}
          />
          <span className="text-xs text-gray-500 min-w-[28px]">°</span>
        </div>
      </div>

      {/* k */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
          Luftwiderstand k
        </label>
        <div className="flex items-center gap-2">
          <input
            type="range" min={0} max={0.2} step={0.005} value={k}
            className="flex-1 accent-blue-400 cursor-pointer"
            onChange={e => setK(Number(e.target.value))}
          />
          <input
            type="number" min={0} max={0.2} step={0.005} value={k}
            className="w-[58px] px-1.5 py-1 text-right text-sm bg-[#2d3239] border border-gray-700 rounded text-white focus:outline-none focus:border-blue-400"
            onChange={e => setK(clamp(Number(e.target.value), 0, 0.2))}
          />
          <span className="text-xs text-gray-500 min-w-[28px]">s⁻¹</span>
        </div>
      </div>

      <button
        className="mt-1 py-2.5 bg-blue-400 hover:bg-blue-500 text-white font-semibold rounded-md text-sm cursor-pointer transition-colors border-none"
        onClick={() => onSimulate({ initialVelocity: v0, launchAngle: alpha, dragCoefficient: k })}
      >
        Wurf simulieren
      </button>

      <button
        className="py-2 bg-transparent text-gray-500 hover:text-gray-300 border border-gray-700 hover:border-gray-600 hover:bg-[#2d3239] rounded-md text-sm cursor-pointer transition-all"
        onClick={onReset}
      >
        Alle Daten resetten
      </button>
    </aside>
  );
}
