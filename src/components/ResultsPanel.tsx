import { SimulationResult } from '../types/simulation';
import ChartsPanel from './ChartsPanel';

interface Props {
  simulations: SimulationResult[];
}

const HEADERS = [
  'Wurf', 'v₀ (m/s)', 'α (°)', 'k (s⁻¹)',
  'Flugweite (m)', 'Max. Höhe (m)', 'Flugzeit (s)',
  'Max. Geschw. (m/s)', 'Endgeschw. (m/s)',
];

function exportCSV(simulations: SimulationResult[]) {
  const csvHeaders = [
    'Wurf', 'v0 (m/s)', 'alpha (Grad)', 'k (1/s)',
    'Flugweite (m)', 'Max. Hoehe (m)', 'Flugzeit (s)',
    'Max. Geschw. (m/s)', 'Endgeschw. (m/s)',
  ];

  const rows = simulations.map(s => [
    s.id,
    s.params.initialVelocity.toFixed(1),
    s.params.launchAngle.toFixed(1),
    s.params.dragCoefficient.toFixed(3),
    s.stats.range.toFixed(2),
    s.stats.maxHeight.toFixed(2),
    s.stats.flightTime.toFixed(2),
    s.stats.maxVelocity.toFixed(2),
    s.stats.finalVelocity.toFixed(2),
  ]);

  // Semicolon separator for German Excel compatibility
  const csv = '﻿' + [csvHeaders, ...rows]
    .map(row => row.join(';'))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'schraeger_wurf_messwerte.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export default function ResultsPanel({ simulations }: Props) {
  if (simulations.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400 text-sm">
        Noch keine Simulationsdaten vorhanden.
      </div>
    );
  }

  return (
    <div className="p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-600">
          {simulations.length} Wurf{simulations.length !== 1 ? 'ü' + 'rfe'}  gespeichert
        </span>
        <button
          onClick={() => exportCSV(simulations)}
          className="px-3 py-1.5 text-xs font-semibold bg-green-600 hover:bg-green-700 text-white rounded-md cursor-pointer transition-colors border-none"
        >
          ↓ CSV exportieren
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[680px]">
          <thead>
            <tr>
              {HEADERS.map(h => (
                <th
                  key={h}
                  className="text-left px-3 py-2 bg-gray-200 border-b-2 border-gray-300 font-semibold text-gray-600 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {simulations.map(s => (
              <tr key={s.id} className="hover:bg-gray-100">
                <td className="px-3 py-1.5 border-b border-gray-100">
                  <span style={{ color: s.color }} className="font-bold">#{s.id}</span>
                </td>
                <td className="px-3 py-1.5 border-b border-gray-100">{s.params.initialVelocity.toFixed(1)}</td>
                <td className="px-3 py-1.5 border-b border-gray-100">{s.params.launchAngle.toFixed(1)}</td>
                <td className="px-3 py-1.5 border-b border-gray-100">{s.params.dragCoefficient.toFixed(3)}</td>
                <td className="px-3 py-1.5 border-b border-gray-100">{s.stats.range.toFixed(2)}</td>
                <td className="px-3 py-1.5 border-b border-gray-100">{s.stats.maxHeight.toFixed(2)}</td>
                <td className="px-3 py-1.5 border-b border-gray-100">{s.stats.flightTime.toFixed(2)}</td>
                <td className="px-3 py-1.5 border-b border-gray-100">{s.stats.maxVelocity.toFixed(2)}</td>
                <td className="px-3 py-1.5 border-b border-gray-100">{s.stats.finalVelocity.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ChartsPanel simulations={simulations} />
    </div>
  );
}
