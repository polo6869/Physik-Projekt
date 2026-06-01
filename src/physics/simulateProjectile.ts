import { SimulationParams, TrajectoryPoint } from '../types/simulation';

export function simulateProjectile(params: SimulationParams): TrajectoryPoint[] {
  const g = 9.81;
  const dt = 0.02;
  const angleRad = (params.launchAngle * Math.PI) / 180;

  let t = 0;
  let x = 0;
  let y = 0;
  let vx = params.initialVelocity * Math.cos(angleRad);
  let vy = params.initialVelocity * Math.sin(angleRad);
  const points: TrajectoryPoint[] = [];

  while (y >= 0 && t < 60) {
    const v = Math.sqrt(vx * vx + vy * vy);
    points.push({ t, x, y, vx, vy, v });

    const ax = -params.dragCoefficient * vx;
    const ay = -g - params.dragCoefficient * vy;

    vx += ax * dt;
    vy += ay * dt;
    x += vx * dt;
    y += vy * dt;
    t += dt;
  }

  return points;
}
