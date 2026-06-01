import { ThrowResult } from '../types';

interface Props {
  title: string;
  throws: ThrowResult[];
  getValue: (t: ThrowResult) => number;
  unit: string;
}

export default function BarChart({ title, throws, getValue, unit }: Props) {
  const values = throws.map(getValue);
  const max = Math.max(...values, 0);

  return (
    <div className="bar-chart">
      <h4 className="chart-title">{title}</h4>
      <div className="bars">
        {throws.map((t, i) => {
          const val = values[i];
          const pct = max > 0 ? (val / max) * 100 : 0;
          return (
            <div key={t.id} className="bar-row">
              <span className="bar-label" style={{ color: t.color }}>
                #{t.id}
              </span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${pct}%`, backgroundColor: t.color }}
                />
              </div>
              <span className="bar-value">
                {val.toFixed(1)} {unit}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
