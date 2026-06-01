import { TrajectoryPoint, SimulationStats } from '../types/simulation';

export function calculateStats(points: TrajectoryPoint[]): SimulationStats {
  const maxHeight = Math.max(...points.map(p => p.y));
  const range = points[points.length - 1]?.x ?? 0;
  const flightTime = points[points.length - 1]?.t ?? 0;
  const maxVelocity = Math.max(...points.map(p => p.v));
  const finalVelocity = points[points.length - 1]?.v ?? 0;

  return { maxHeight, range, flightTime, maxVelocity, finalVelocity };
}
