'use client';

import React, { useId } from 'react';
import type { FiguralCell, FiguralQuestionData, FiguralShape } from '@/lib/questions/types';

const COLOR_MAP: Record<NonNullable<FiguralShape['color']>, string> = {
  light: '#e2e8f0',
  accent: '#38bdf8',
  amber: '#fbbf24',
  rose: '#fb7185',
};

function renderShape(shape: FiguralShape, idx: number, stripeId: string) {
  const cx = shape.x ?? 50;
  const cy = shape.y ?? 50;
  const s = shape.size ?? 26;
  const rot = shape.rotation ?? 0;
  const strokeColor = COLOR_MAP[shape.color ?? 'light'];
  const sw = shape.strokeWidth ?? 3;

  let fillVal = 'none';
  if (shape.fill === 'solid') fillVal = strokeColor;
  else if (shape.fill === 'muted') fillVal = 'rgba(148, 163, 184, 0.35)';
  else if (shape.fill === 'accent') fillVal = '#38bdf8';
  else if (shape.fill === 'striped') fillVal = `url(#${stripeId})`;

  const transform = rot ? `rotate(${rot} ${cx} ${cy})` : undefined;

  switch (shape.type) {
    case 'circle':
    case 'dot':
      return (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={s}
          fill={shape.type === 'dot' && !shape.fill ? strokeColor : fillVal}
          stroke={strokeColor}
          strokeWidth={shape.type === 'dot' ? 2 : sw}
        />
      );

    case 'ring':
      return (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={s} fill="none" stroke={strokeColor} strokeWidth={sw} />
          <circle cx={cx} cy={cy} r={s * 0.55} fill={fillVal} stroke={strokeColor} strokeWidth={sw * 0.75} />
        </g>
      );

    case 'square':
      return (
        <rect
          key={idx}
          x={cx - s}
          y={cy - s}
          width={s * 2}
          height={s * 2}
          rx={2}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          transform={transform}
        />
      );

    case 'rect':
      return (
        <rect
          key={idx}
          x={cx - s * 1.2}
          y={cy - s * 0.65}
          width={s * 2.4}
          height={s * 1.3}
          rx={2}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          transform={transform}
        />
      );

    case 'triangle': {
      const topY = cy - s;
      const botY = cy + s * 0.8;
      const leftX = cx - s * 0.95;
      const rightX = cx + s * 0.95;
      return (
        <polygon
          key={idx}
          points={`${cx},${topY} ${rightX},${botY} ${leftX},${botY}`}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }

    case 'diamond':
      return (
        <polygon
          key={idx}
          points={`${cx},${cy - s} ${cx + s * 0.85},${cy} ${cx},${cy + s} ${cx - s * 0.85},${cy}`}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
          transform={transform}
        />
      );

    case 'pentagon': {
      const pts = Array.from({ length: 5 }, (_, i) => {
        const angle = ((i * 72 - 90) * Math.PI) / 180;
        return `${cx + s * Math.cos(angle)},${cy + s * Math.sin(angle)}`;
      }).join(' ');
      return (
        <polygon
          key={idx}
          points={pts}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }

    case 'hexagon': {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const angle = ((i * 60 - 90) * Math.PI) / 180;
        return `${cx + s * Math.cos(angle)},${cy + s * Math.sin(angle)}`;
      }).join(' ');
      return (
        <polygon
          key={idx}
          points={pts}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }

    case 'star': {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 === 0 ? s : s * 0.45;
        const angle = ((i * 36 - 90) * Math.PI) / 180;
        return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
      }).join(' ');
      return (
        <polygon
          key={idx}
          points={pts}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }

    case 'arrow': {
      // Upward-pointing block arrow centered at (cx, cy), rotated by `rot`
      const headH = s * 0.85;
      const headW = s * 0.72;
      const shaftW = s * 0.28;
      const top = cy - s;
      const bot = cy + s;
      const neckY = top + headH;
      const pts = [
        `${cx},${top}`,
        `${cx + headW},${neckY}`,
        `${cx + shaftW},${neckY}`,
        `${cx + shaftW},${bot}`,
        `${cx - shaftW},${bot}`,
        `${cx - shaftW},${neckY}`,
        `${cx - headW},${neckY}`,
      ].join(' ');
      return (
        <polygon
          key={idx}
          points={pts}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }

    case 'line':
      return (
        <line
          key={idx}
          x1={cx - s}
          y1={cy}
          x2={cx + s}
          y2={cy}
          stroke={strokeColor}
          strokeWidth={sw + 1}
          strokeLinecap="round"
          transform={transform}
        />
      );

    case 'cross':
      return (
        <g key={idx} transform={transform}>
          <line
            x1={cx - s}
            y1={cy}
            x2={cx + s}
            y2={cy}
            stroke={strokeColor}
            strokeWidth={sw + 1}
            strokeLinecap="round"
          />
          <line
            x1={cx}
            y1={cy - s}
            x2={cx}
            y2={cy + s}
            stroke={strokeColor}
            strokeWidth={sw + 1}
            strokeLinecap="round"
          />
        </g>
      );

    case 'lshape': {
      const pts = [
        `${cx - s},${cy - s}`,
        `${cx - s * 0.3},${cy - s}`,
        `${cx - s * 0.3},${cy + s * 0.3}`,
        `${cx + s},${cy + s * 0.3}`,
        `${cx + s},${cy + s}`,
        `${cx - s},${cy + s}`,
      ].join(' ');
      return (
        <polygon
          key={idx}
          points={pts}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }

    case 'arc':
      return (
        <path
          key={idx}
          d={`M ${cx - s} ${cy} A ${s} ${s} 0 0 1 ${cx + s} ${cy}`}
          fill={fillVal}
          stroke={strokeColor}
          strokeWidth={sw}
          strokeLinecap="round"
          transform={transform}
        />
      );

    default:
      return null;
  }
}

export function FiguralCellSvg({
  cell,
  size = 88,
  className = '',
}: {
  cell: FiguralCell;
  size?: number;
  className?: string;
}) {
  const rawId = useId();
  const stripeId = `stripe-${rawId.replace(/:/g, '')}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`rounded-xl bg-slate-950/90 border border-slate-700/80 shrink-0 ${className}`}
      role="img"
      aria-label="Diagram soal figural"
    >
      <defs>
        <pattern
          id={stripeId}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="8" stroke="#38bdf8" strokeWidth="3" />
        </pattern>
      </defs>

      {/* Optional background grid inside cell */}
      {cell.grid === '2x2' && (
        <g stroke="#334155" strokeWidth="1.5" strokeDasharray="3 3">
          <line x1="50" y1="6" x2="50" y2="94" />
          <line x1="6" y1="50" x2="94" y2="50" />
        </g>
      )}
      {cell.grid === 'diag' && (
        <g stroke="#334155" strokeWidth="1.5" strokeDasharray="3 3">
          <line x1="8" y1="8" x2="92" y2="92" />
          <line x1="92" y1="8" x2="8" y2="92" />
        </g>
      )}
      {cell.grid === 'cross' && (
        <g stroke="#334155" strokeWidth="1.5">
          <line x1="50" y1="6" x2="50" y2="94" />
          <line x1="6" y1="50" x2="94" y2="50" />
        </g>
      )}

      {cell.shapes.map((shape, i) => renderShape(shape, i, stripeId))}
    </svg>
  );
}

function QuestionMarkCell({ size = 88 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-xl bg-blue-950/50 border-2 border-dashed border-blue-400/70 flex items-center justify-center shrink-0"
    >
      <span className="text-3xl font-black text-blue-300">?</span>
    </div>
  );
}

export function FiguralQuestionDisplay({ data }: { data: FiguralQuestionData }) {
  if (data.kind === 'serial') {
    return (
      <div className="my-5 p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-400 mb-3">
          Deret Gambar (Serial)
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {data.panels.map((cell, idx) => (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center gap-1">
                <FiguralCellSvg cell={cell} size={86} />
                <span className="text-[10px] text-slate-400 font-mono">({idx + 1})</span>
              </div>
              <span className="text-slate-500 font-bold text-lg select-none">→</span>
            </React.Fragment>
          ))}
          <div className="flex flex-col items-center gap-1">
            <QuestionMarkCell size={86} />
            <span className="text-[10px] text-blue-400 font-mono font-bold">(5)</span>
          </div>
        </div>
      </div>
    );
  }

  if (data.kind === 'analogy') {
    const [p1, p2, p3] = data.panels;
    return (
      <div className="my-5 p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-400 mb-3">
          Analogi Gambar (1 → 2 :: 3 → ?)
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
            <div className="flex flex-col items-center gap-1">
              <FiguralCellSvg cell={p1} size={84} />
              <span className="text-[10px] text-slate-400">Gambar 1</span>
            </div>
            <span className="text-teal-400 font-bold text-xl">→</span>
            <div className="flex flex-col items-center gap-1">
              <FiguralCellSvg cell={p2} size={84} />
              <span className="text-[10px] text-slate-400">Gambar 2</span>
            </div>
          </div>

          <span className="text-amber-400 font-black text-xl px-1">::</span>

          <div className="flex items-center gap-2.5 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
            <div className="flex flex-col items-center gap-1">
              <FiguralCellSvg cell={p3} size={84} />
              <span className="text-[10px] text-slate-400">Gambar 3</span>
            </div>
            <span className="text-teal-400 font-bold text-xl">→</span>
            <div className="flex flex-col items-center gap-1">
              <QuestionMarkCell size={84} />
              <span className="text-[10px] text-blue-400 font-bold">Gambar 4</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Matrix 3x3
  return (
    <div className="my-5 p-4 rounded-2xl bg-slate-950/70 border border-slate-800 flex flex-col items-center">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-400 mb-3 self-start">
        Penalaran Matriks (3 × 3)
      </div>
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
        {data.panels.slice(0, 8).map((cell, idx) => (
          <FiguralCellSvg key={idx} cell={cell} size={84} />
        ))}
        <QuestionMarkCell size={84} />
      </div>
    </div>
  );
}
