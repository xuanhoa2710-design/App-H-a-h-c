import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { Molecule3DModel } from '../data/chemistryLibrary';

const ELEMENT_LEGEND_META: Record<string, { name: string; color: string }> = {
  C: { name: 'Carbon (C)', color: '#475569' },
  H: { name: 'Hydrogen (H)', color: '#e2e8f0' },
  O: { name: 'Oxygen (O)', color: '#dc2626' },
  N: { name: 'Nitrogen (N)', color: '#2563eb' },
  Cl: { name: 'Chlorine (Cl)', color: '#16a34a' },
};

export function Molecule3DViewer({
  molecule,
  heightClass = 'h-72 sm:h-80',
  compact = false,
}: {
  molecule: Molecule3DModel;
  heightClass?: string;
  compact?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotRef = useRef({ x: 0.34, y: 0.52 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1);

  // Reset subtle camera angle & zoom cleanly when switching molecule
  useEffect(() => {
    rotRef.current = { x: 0.34, y: 0.52 };
    setZoom(1);
  }, [molecule.id]);

  // Compute molecule bounding radius for balanced auto-framing
  const autoScale = useMemo(() => {
    let maxDist = 75;
    for (const a of molecule.atoms) {
      const d = Math.hypot(a.x, a.y, a.z) + a.r;
      if (d > maxDist) maxDist = d;
    }
    return Math.min(1.18, 132 / maxDist);
  }, [molecule]);

  // Elements present in current molecule for crisp CPK legend
  const presentElements = useMemo(() => {
    const seen = new Set<string>();
    for (const a of molecule.atoms) seen.add(a.el);
    return Array.from(seen).filter((el) => Boolean(ELEMENT_LEGEND_META[el]));
  }, [molecule]);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (autoRotate && !dragRef.current.active) {
        rotRef.current.y += dt * 0.55;
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          ctx.clearRect(0, 0, w, h);

          // Subtle radial lab backdrop
          const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 16, w * 0.5, h * 0.5, w * 0.65);
          bg.addColorStop(0, '#0f172a');
          bg.addColorStop(1, '#020617');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          const scale = autoScale * zoom;
          const cosX = Math.cos(rotRef.current.x);
          const sinX = Math.sin(rotRef.current.x);
          const cosY = Math.cos(rotRef.current.y);
          const sinY = Math.sin(rotRef.current.y);

          const projected = molecule.atoms.map((a, index) => {
            const sx = a.x * scale;
            const sy = a.y * scale;
            const sz = a.z * scale;
            const x1 = sx * cosY - sz * sinY;
            const z1 = sx * sinY + sz * cosY;
            const y2 = sy * cosX - z1 * sinX;
            const z2 = sy * sinX + z1 * cosX;
            const perspective = 380 / (380 - z2);
            return {
              ...a,
              index,
              px: w / 2 + x1 * perspective,
              py: h / 2 + y2 * perspective,
              pz: z2,
              pr: Math.max(7, a.r * scale * perspective),
            };
          });

          // Combine bonds and atoms into a single depth-sorted draw queue so front bonds overlap back atoms naturally
          type DrawItem =
            | { kind: 'bond'; z: number; i: number; j: number; order: number }
            | { kind: 'atom'; z: number; atom: (typeof projected)[number] };

          const queue: DrawItem[] = [];
          for (const [i, j, order = 1] of molecule.bonds) {
            const a = projected[i];
            const b = projected[j];
            if (!a || !b) continue;
            queue.push({ kind: 'bond', z: (a.pz + b.pz) * 0.5 - 1, i, j, order });
          }
          for (const atom of projected) {
            queue.push({ kind: 'atom', z: atom.pz, atom });
          }
          queue.sort((u, v) => u.z - v.z);

          ctx.lineCap = 'round';
          for (const item of queue) {
            if (item.kind === 'bond') {
              const a = projected[item.i];
              const b = projected[item.j];
              const dx = b.px - a.px;
              const dy = b.py - a.py;
              const len = Math.hypot(dx, dy) || 1;
              const nx = -dy / len;
              const ny = dx / len;
              const avgPersp = 380 / (380 - item.z);

              const bondStroke =
                item.order >= 2 ? '#38bdf8' : '#94a3b8';

              if (item.order === 3) {
                const off = 5.4 * avgPersp;
                ctx.strokeStyle = bondStroke;
                ctx.lineWidth = Math.max(2, 2.8 * avgPersp);
                ctx.beginPath();
                ctx.moveTo(a.px, a.py);
                ctx.lineTo(b.px, b.py);
                ctx.moveTo(a.px + nx * off, a.py + ny * off);
                ctx.lineTo(b.px + nx * off, b.py + ny * off);
                ctx.moveTo(a.px - nx * off, a.py - ny * off);
                ctx.lineTo(b.px - nx * off, b.py - ny * off);
                ctx.stroke();
              } else if (item.order === 2) {
                const off = 4.2 * avgPersp;
                ctx.strokeStyle = bondStroke;
                ctx.lineWidth = Math.max(2.2, 3.2 * avgPersp);
                ctx.beginPath();
                ctx.moveTo(a.px + nx * off, a.py + ny * off);
                ctx.lineTo(b.px + nx * off, b.py + ny * off);
                ctx.moveTo(a.px - nx * off, a.py - ny * off);
                ctx.lineTo(b.px - nx * off, b.py - ny * off);
                ctx.stroke();
              } else {
                ctx.strokeStyle = bondStroke;
                ctx.lineWidth = Math.max(3, 5.2 * avgPersp);
                ctx.beginPath();
                ctx.moveTo(a.px, a.py);
                ctx.lineTo(b.px, b.py);
                ctx.stroke();
              }
            } else {
              const atom = item.atom;
              const grad = ctx.createRadialGradient(
                atom.px - atom.pr * 0.32,
                atom.py - atom.pr * 0.32,
                atom.pr * 0.12,
                atom.px,
                atom.py,
                atom.pr
              );
              grad.addColorStop(0, '#ffffff');
              grad.addColorStop(0.32, atom.color);
              grad.addColorStop(1, '#090f1d');

              ctx.beginPath();
              ctx.arc(atom.px, atom.py, atom.pr, 0, Math.PI * 2);
              ctx.fillStyle = grad;
              ctx.fill();
              ctx.strokeStyle = 'rgba(255,255,255,0.22)';
              ctx.lineWidth = 1;
              ctx.stroke();

              ctx.fillStyle = atom.el === 'H' ? '#0f172a' : '#ffffff';
              const fontPx = Math.max(9, Math.round(atom.pr * 0.68));
              ctx.font = `bold ${fontPx}px "IBM Plex Mono", monospace`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(atom.el, atom.px, atom.py + 0.5);
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [molecule, autoRotate, zoom, autoScale]);

  return (
    <div className="space-y-2.5">
      {/* Interactive 3D Canvas */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
        <canvas
          ref={canvasRef}
          width={560}
          height={compact ? 300 : 340}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
          }}
          onPointerMove={(e) => {
            if (!dragRef.current.active) return;
            const dx = e.clientX - dragRef.current.lastX;
            const dy = e.clientY - dragRef.current.lastY;
            dragRef.current.lastX = e.clientX;
            dragRef.current.lastY = e.clientY;
            rotRef.current = {
              x: rotRef.current.x + dy * 0.012,
              y: rotRef.current.y + dx * 0.012,
            };
          }}
          onPointerUp={() => {
            dragRef.current.active = false;
          }}
          onPointerCancel={() => {
            dragRef.current.active = false;
          }}
          className={`w-full ${heightClass} cursor-grab active:cursor-grabbing touch-none block`}
        />

        {/* Floating compact toolbar */}
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-slate-900/85 backdrop-blur-xs border border-slate-700/80 rounded-lg p-1">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            title={autoRotate ? 'Tạm dừng xoay' : 'Tự động xoay 3D'}
            className="h-8 px-2.5 rounded-md text-[11px] font-semibold text-slate-100 hover:bg-slate-800 inline-flex items-center gap-1"
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5 text-cyan-400" /> : <Play className="w-3.5 h-3.5 text-cyan-400" />}
            <span className="hidden sm:inline">{autoRotate ? 'Dừng xoay' : 'Tự xoay'}</span>
          </button>
          <button
            type="button"
            aria-label="Phóng to"
            onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
            className="w-8 h-8 rounded-md text-slate-200 hover:bg-slate-800 flex items-center justify-center"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Thu nhỏ"
            onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}
            className="w-8 h-8 rounded-md text-slate-200 hover:bg-slate-800 flex items-center justify-center"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Đặt lại góc nhìn"
            onClick={() => {
              rotRef.current = { x: 0.34, y: 0.52 };
              setZoom(1);
            }}
            className="w-8 h-8 rounded-md text-slate-200 hover:bg-slate-800 flex items-center justify-center"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* CPK Color Legend & Drag Hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-3">
          {presentElements.map((el) => {
            const meta = ELEMENT_LEGEND_META[el];
            return (
              <span key={el} className="inline-flex items-center gap-1.5 font-medium">
                <span
                  className="w-2.5 h-2.5 rounded-full border border-slate-400/50 inline-block"
                  style={{ backgroundColor: meta.color }}
                />
                <span>{meta.name}</span>
              </span>
            );
          })}
        </div>
        <span>Kéo chuột hoặc vuốt để xoay 3D</span>
      </div>
    </div>
  );
}
