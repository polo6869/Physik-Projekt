import { ThrowParams, ThrowResult } from './types';

const G = 9.81;
const DT = 0.001;
const SAMPLE_EVERY = 10;

export function simulate(params: ThrowParams, id: number): ThrowResult {
  const { v0, alpha, k } = params;
  const rad = (alpha * Math.PI) / 180;

  let vx = v0 * Math.cos(rad);
  let vy = v0 * Math.sin(rad);
  let x = 0;
  let y = 0;
  let t = 0;
  let step = 0;

  const trajectory: { x: number; y: number }[] = [{ x: 0, y: 0 }];
  let maxHeight = 0;
  let maxSpeed = v0;

  while (t < 10000) {
    const prevX = x;
    const prevY = y;

    // ax = -k*vx,  ay = -g - k*vy
    vx += (-k * vx) * DT;
    vy += (-G - k * vy) * DT;
    x += vx * DT;
    y += vy * DT;
    t += DT;
    step++;

    if (y < 0) {
      const frac = prevY / (prevY - y);
      const xLand = prevX + frac * (x - prevX);
      trajectory.push({ x: xLand, y: 0 });
      x = xLand;
      t = t - DT + frac * DT;
      break;
    }

    if (step % SAMPLE_EVERY === 0) {
      trajectory.push({ x, y });
    }

    if (y > maxHeight) maxHeight = y;
    const speed = Math.sqrt(vx * vx + vy * vy);
    if (speed > maxSpeed) maxSpeed = speed;
  }

  const finalSpeed = Math.sqrt(vx * vx + vy * vy);

  return {
    id,
    color: '',
    params: { ...params },
    trajectory,
    range: x,
    maxHeight,
    flightTime: t,
    maxSpeed,
    finalSpeed,
  };
}
