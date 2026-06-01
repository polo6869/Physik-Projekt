export type SimulationParams = {
  initialVelocity: number;
  launchAngle: number;
  dragCoefficient: number;
};

export type TrajectoryPoint = {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  v: number;
};

export type SimulationStats = {
  maxHeight: number;
  range: number;
  flightTime: number;
  maxVelocity: number;
  finalVelocity: number;
};

export type SimulationResult = {
  id: number;
  color: string;
  params: SimulationParams;
  points: TrajectoryPoint[];
  stats: SimulationStats;
};
