export interface ThrowParams {
  v0: number;
  alpha: number;
  k: number;
}

export interface ThrowResult {
  id: number;
  color: string;
  params: ThrowParams;
  trajectory: { x: number; y: number }[];
  range: number;
  maxHeight: number;
  flightTime: number;
  maxSpeed: number;
  finalSpeed: number;
}
