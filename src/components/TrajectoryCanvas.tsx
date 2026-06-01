import { useEffect, useRef } from 'react';
import { SimulationResult } from '../types/simulation';

interface Props {
  simulations: SimulationResult[];
}

const PAD = { top: 20, right: 20, bottom: 38, left: 52 };

function drawCanvas(canvas: HTMLCanvasElement, simulations: SimulationResult[]) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  if (simulations.length === 0) {
    ctx.fillStyle = '#adb5bd';
    ctx.font = '15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Noch kein Wurf simuliert', W / 2, H / 2);
    return;
  }

  let maxX = 0;
  let maxY = 0;
  for (const s of simulations) {
    for (const p of s.points) {
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }
  }
  maxX = maxX > 0 ? maxX * 1.1 : 10;
  maxY = maxY > 0 ? maxY * 1.1 : 5;

  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const toX = (x: number) => PAD.left + (x / maxX) * plotW;
  const toY = (y: number) => PAD.top + plotH - (y / maxY) * plotH;

  // Grid
  ctx.strokeStyle = '#e9ecef';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const val = (maxX / 5) * i;
    const cx = toX(val);
    ctx.beginPath(); ctx.moveTo(cx, PAD.top); ctx.lineTo(cx, PAD.top + plotH); ctx.stroke();
    ctx.fillStyle = '#868e96'; ctx.font = '11px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(val.toFixed(0), cx, PAD.top + plotH + 5);
  }
  for (let i = 0; i <= 4; i++) {
    const val = (maxY / 4) * i;
    const cy = toY(val);
    ctx.beginPath(); ctx.moveTo(PAD.left, cy); ctx.lineTo(PAD.left + plotW, cy); ctx.stroke();
    ctx.fillStyle = '#868e96'; ctx.font = '11px sans-serif';
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillText(val.toFixed(0), PAD.left - 5, cy);
  }

  // Axes
  ctx.strokeStyle = '#343a40'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD.left, PAD.top); ctx.lineTo(PAD.left, PAD.top + plotH);
  ctx.lineTo(PAD.left + plotW, PAD.top + plotH); ctx.stroke();

  ctx.fillStyle = '#495057'; ctx.font = '12px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
  ctx.fillText('Weite (m)', PAD.left + plotW / 2, H - 1);
  ctx.save();
  ctx.translate(13, PAD.top + plotH / 2); ctx.rotate(-Math.PI / 2);
  ctx.textBaseline = 'top'; ctx.fillText('Höhe (m)', 0, 0);
  ctx.restore();

  // Trajectories
  for (const s of simulations) {
    if (s.points.length < 2) continue;
    ctx.strokeStyle = s.color; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(toX(s.points[0].x), toY(s.points[0].y));
    for (let i = 1; i < s.points.length; i++) {
      ctx.lineTo(toX(s.points[i].x), toY(s.points[i].y));
    }
    ctx.stroke();

    let peakIdx = 0;
    for (let i = 1; i < s.points.length; i++) {
      if (s.points[i].y > s.points[peakIdx].y) peakIdx = i;
    }
    const peak = s.points[peakIdx];
    ctx.fillStyle = s.color; ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText(`#${s.id}`, toX(peak.x), toY(peak.y) - 4);
  }
}

export default function TrajectoryCanvas({ simulations }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simsRef = useRef(simulations);
  simsRef.current = simulations;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    canvas.width = wrapper.clientWidth;
    canvas.height = wrapper.clientHeight;
    drawCanvas(canvas, simulations);
  }, [simulations]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;
    const ro = new ResizeObserver(() => {
      canvas.width = wrapper.clientWidth;
      canvas.height = wrapper.clientHeight;
      drawCanvas(canvas, simsRef.current);
    });
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="w-full h-full">
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}
