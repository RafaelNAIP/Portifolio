const body = "fill-pawn stroke-pawn-edge";

/** The pawn, drawn around (0, 0). Used by the board and by the trail. */
export function PawnShape() {
  return (
    <>
      <ellipse data-pawn-body cx={0} cy={26} rx={22} ry={8} strokeWidth={3} className={body} />
      <path data-pawn-body d="M-13 26 C-9 8 -6 2 -6 -6 L6 -6 C6 2 9 8 13 26 Z" strokeWidth={3} strokeLinejoin="round" className={body} />
      <circle data-pawn-body cx={0} cy={-17} r={12} strokeWidth={3} className={body} />
    </>
  );
}
