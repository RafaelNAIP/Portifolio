import type { CSSProperties } from "react";
import { PawnShape } from "./pawn";

/**
 * The board: seven houses, one per section of the page. The career house is pink, the pawn is yellow.
 * On load the houses fit in and the pawn drops on the first (CSS in globals.css); the walk is the
 * trail's job (trail.tsx).
 */
const SIZE = 80;
const STEP = 92;
// Column and row of each house, in order. The path turns at the fourth house.
const HOUSES: [number, number][] = [
  [0, 0],
  [1, 0],
  [2, 0],
  [3, 0],
  [3, 1],
  [2, 1],
  [1, 1],
];
const CAREER = 3; // fourth house = Experience

export function Board({ className = "" }: { className?: string }) {
  const x = (col: number) => 8 + col * STEP;
  const y = (row: number) => 8 + row * STEP;
  return (
    <svg
      data-board
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 380 190"
      className={`h-auto w-full ${className}`}
    >
      {HOUSES.map(([col, row], i) => (
        <g key={i} data-house className="board-house" style={{ "--i": i } as CSSProperties}>
          <rect
            x={x(col)}
            y={y(row)}
            width={SIZE}
            height={SIZE}
            rx={10}
            strokeWidth={i === CAREER ? 4 : 2}
            className={i === CAREER ? "fill-surface stroke-mark" : "fill-surface stroke-line"}
            {...(i === CAREER ? { "data-milestone": "" } : {})}
          />
          <text
            x={x(col) + SIZE - 10}
            y={y(row) + SIZE - 10}
            textAnchor="end"
            fontSize={16}
            className="fill-muted font-display"
          >
            {i + 1}
          </text>
        </g>
      ))}
      <g data-pawn transform={`translate(${x(0) + SIZE / 2} ${y(0) + SIZE / 2 - 4})`}>
        {/* The inner group drops; the outer one holds the position. */}
        <g data-pawn-drop className="board-pawn">
          <PawnShape />
        </g>
      </g>
    </svg>
  );
}
