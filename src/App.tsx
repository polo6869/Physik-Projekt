import { useState } from 'react';
import Sidebar from './components/Sidebar';
import TrajectoryCanvas from './components/TrajectoryCanvas';
import ResultsPanel from './components/ResultsPanel';
import { SimulationResult, SimulationParams } from './types/simulation';
import { simulateProjectile } from './physics/simulateProjectile';
import { calculateStats } from './physics/calculateStats';

const COLORS = [
  '#e03131', '#1971c2', '#2f9e44', '#e67700',
  '#862e9c', '#0c8599', '#c2255c', '#5c7cfa',
];

export default function App() {
  const [simulations, setSimulations] = useState<SimulationResult[]>([]);

  function handleSimulate(params: SimulationParams) {
    const points = simulateProjectile(params);
    const stats = calculateStats(points);
    const newSim: SimulationResult = {
      id: simulations.length + 1,
      color: COLORS[simulations.length % COLORS.length],
      params,
      points,
      stats,
    };
    setSimulations(prev => [...prev, newSim]);
  }

  function handleReset() {
    setSimulations([]);
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar onSimulate={handleSimulate} onReset={handleReset} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <div className="flex-1 min-h-0 p-4 bg-white border-b-2 border-gray-200">
          <TrajectoryCanvas simulations={simulations} />
        </div>
        <div className="h-[340px] min-h-[340px] overflow-y-auto bg-gray-50">
          <ResultsPanel simulations={simulations} />
        </div>
      </div>
    </div>
  );
}
