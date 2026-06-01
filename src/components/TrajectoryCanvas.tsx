import { useEffect, useRef } from 'react';
import { ThrowResult } from '../types';

interface Props {
  throws: ThrowResult[];
}

const PAD = { top: 20, right: 20, bottom: 38, left: 52 };

function drawCanvas(canvas: HTMLCanvasElement, throws: ThrowResult[]) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  if (throws.length === 0) {
    ctx.fillStyle = '#adb5bd';
    ctx.font = '15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Noch kein Wurf simuliert', W / 2, H / 2);
    return;
  }

  let maxX = 0;
  let maxY = 0;
  for (const t of throws) {
    for (const p of t.trajectory) {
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
    ctx.beginPath();
    ctx.moveTo(cx, PAD.top);
    ctx.lineTo(cx, PAD.top + plotH);
    ctx.stroke();
    ctx.fillStyle = '#868e96';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(val.toFixed(0), cx, PAD.top + plotH + 5);
  }
  for (let i = 0; i <= 4; i++) {
    const val = (maxY / 4) * i;
    const cy = toY(val);
    ctx.beginPath();
    ctx.moveTo(PAD.left, cy);
    ctx.lineTo(PAD.left + plotW, cy);
    ctx.stroke();
    ctx.fillStyle = '#868e96';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(val.toFixed(0), PAD.left - 5, cy);
  }

  // Axes
  ctx.strokeStyle = '#343a40';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD.left, PAD.top);
  ctx.lineTo(PAD.left, PAD.top + plotH);
  ctx.lineTo(PAD.left + plotW, PAD.top + plotH);
  ctx.stroke();

  // Axis labels
  ctx.fillStyle = '#495057';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText('Weite (m)', PAD.left + plotW / 2, H - 1);

  ctx.save();
  ctx.translate(13, PAD.top + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textBaseline = 'top';
  ctx.fillText('Höhe (m)', 0, 0);
  ctx.restore();

  // Trajectories
  for (const t of throws) {
    if (t.trajectory.length < 2) continue;
    ctx.strokeStyle = t.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(toX(t.trajectory[0].x), toY(t.trajectory[0].y));
    for (let i = 1; i < t.trajectory.length; i++) {
      ctx.lineTo(toX(t.trajectory[i].x), toY(t.trajectory[i].y));
    }
    ctx.stroke();

    // Label at peak
    let peakIdx = 0;
    for (let i = 1; i < t.trajectory.length; i++) {
      if (t.trajectory[i].y > t.trajectory[peakIdx].y) peakIdx = i;
    }
    const peak = t.trajectory[peakIdx];
    ctx.fillStyle = t.color;
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`#${t.id}`, toX(peak.x), toY(peak.y) - 4);
  }
}

export default function TrajectoryCanvas({ throws }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const throwsRef = useRef(throws);
  throwsRef.current = throws;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    canvas.width = wrapper.clientWidth;
    canvas.height = wrapper.clientHeight;
    drawCanvas(canvas, throws);
  }, [throws]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;
    const ro = new ResizeObserver(() => {
      canvas.width = wrapper.clientWidth;
      canvas.height = wrapper.clientHeight;
      drawCanvas(canvas, throwsRef.current);
    });
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} style={{ width: '100%', height: '100%' }}>
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  );
}
