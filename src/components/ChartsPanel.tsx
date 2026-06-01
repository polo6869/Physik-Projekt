import type { ReactNode } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line,
} from 'recharts';
import { SimulationResult } from '../types/simulation';

interface Props {
  simulations: SimulationResult[];
}

function ChartCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex-1 min-w-[180px] bg-white border border-gray-200 rounded-lg p-3">
      <h4 className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">{title}</h4>
      {children}
    </div>
  );
}

const tickStyle = { fontSize: 11, fill: '#6c757d' };
const margin = { top: 4, right: 8, bottom: 0, left: -10 };

export default function ChartsPanel({ simulations }: Props) {
  const barData = simulations.map(s => ({
    name: `#${s.id}`,
    Flugweite: parseFloat(s.stats.range.toFixed(2)),
    'Max. Höhe': parseFloat(s.stats.maxHeight.toFixed(2)),
    Flugzeit: parseFloat(s.stats.flightTime.toFixed(2)),
  }));

  const lastSim = simulations[simulations.length - 1];
  const speedData = lastSim
    ? lastSim.points.map(p => ({
        t: parseFloat(p.t.toFixed(2)),
        v: parseFloat(p.v.toFixed(2)),
      }))
    : [];

  return (
    <div className="flex flex-wrap gap-3">
      <ChartCard title="Flugweite (m)">
        <ResponsiveContainer width="100%" height={110}>
          <BarChart data={barData} margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={tickStyle} />
            <YAxis tick={tickStyle} />
            <Tooltip formatter={(v: number) => [`${v} m`, 'Flugweite']} />
            <Bar dataKey="Flugweite" fill="#4dabf7" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Max. Höhe (m)">
        <ResponsiveContainer width="100%" height={110}>
          <BarChart data={barData} margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={tickStyle} />
            <YAxis tick={tickStyle} />
            <Tooltip formatter={(v: number) => [`${v} m`, 'Max. Höhe']} />
            <Bar dataKey="Max. Höhe" fill="#51cf66" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Flugzeit (s)">
        <ResponsiveContainer width="100%" height={110}>
          <BarChart data={barData} margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={tickStyle} />
            <YAxis tick={tickStyle} />
            <Tooltip formatter={(v: number) => [`${v} s`, 'Flugzeit']} />
            <Bar dataKey="Flugzeit" fill="#ff922b" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {speedData.length > 0 && (
        <ChartCard title={`Geschwindigkeit über Zeit – Wurf #${lastSim.id}`}>
          <ResponsiveContainer width="100%" height={110}>
            <LineChart data={speedData} margin={margin}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="t" tick={tickStyle} />
              <YAxis tick={tickStyle} />
              <Tooltip formatter={(v: number) => [`${v} m/s`, 'Geschwindigkeit']} />
              <Line
                type="monotone"
                dataKey="v"
                stroke={lastSim.color}
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      )}
    </div>
  );
}
