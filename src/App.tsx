import { useState } from 'react';
import Sidebar from './components/Sidebar';
import TrajectoryCanvas from './components/TrajectoryCanvas';
import ResultsSection from './components/ResultsSection';
import { ThrowResult, ThrowParams } from './types';
import { simulate } from './physics';
import './App.css';

const COLORS = [
  '#e03131', '#1971c2', '#2f9e44', '#e67700',
  '#862e9c', '#0c8599', '#c2255c', '#5c7cfa',
];

export default function App() {
  const [throws, setThrows] = useState<ThrowResult[]>([]);
  const [nextId, setNextId] = useState(1);

  function handleSimulate(params: ThrowParams) {
    const result = simulate(params, nextId);
    const fullResult: ThrowResult = {
      ...result,
      color: COLORS[(nextId - 1) % COLORS.length],
    };
    setThrows(prev => [...prev, fullResult]);
    setNextId(id => id + 1);
  }

  function handleReset() {
    setThrows([]);
    setNextId(1);
  }

  return (
    <div className="app">
      <Sidebar onSimulate={handleSimulate} onReset={handleReset} />
      <div className="main-content">
        <div className="canvas-section">
          <TrajectoryCanvas throws={throws} />
        </div>
        <div className="results-panel">
          <ResultsSection throws={throws} />
        </div>
      </div>
    </div>
  );
}
