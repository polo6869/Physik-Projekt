import { ThrowResult } from '../types';
import BarChart from './BarChart';
import './ResultsSection.css';

interface Props {
  throws: ThrowResult[];
}

export default function ResultsSection({ throws }: Props) {
  if (throws.length === 0) {
    return (
      <div className="results-empty">
        Noch keine Simulationsdaten vorhanden.
      </div>
    );
  }

  return (
    <div className="results-content">
      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th>Wurf</th>
              <th>v₀ (m/s)</th>
              <th>α (°)</th>
              <th>k (s⁻¹)</th>
              <th>Flugweite (m)</th>
              <th>Max. Höhe (m)</th>
              <th>Flugzeit (s)</th>
              <th>Max. Geschw. (m/s)</th>
              <th>Endgeschw. (m/s)</th>
            </tr>
          </thead>
          <tbody>
            {throws.map(t => (
              <tr key={t.id}>
                <td>
                  <span style={{ color: t.color, fontWeight: 700 }}>#{t.id}</span>
                </td>
                <td>{t.params.v0.toFixed(1)}</td>
                <td>{t.params.alpha.toFixed(1)}</td>
                <td>{t.params.k.toFixed(2)}</td>
                <td>{t.range.toFixed(2)}</td>
                <td>{t.maxHeight.toFixed(2)}</td>
                <td>{t.flightTime.toFixed(2)}</td>
                <td>{t.maxSpeed.toFixed(2)}</td>
                <td>{t.finalSpeed.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="charts-row">
        <BarChart
          title="Flugweite"
          throws={throws}
          getValue={t => t.range}
          unit="m"
        />
        <BarChart
          title="Max. Höhe"
          throws={throws}
          getValue={t => t.maxHeight}
          unit="m"
        />
        <BarChart
          title="Flugzeit"
          throws={throws}
          getValue={t => t.flightTime}
          unit="s"
        />
      </div>
    </div>
  );
}
