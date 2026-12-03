import { Position } from "@/types/board";
import {
  calculateBoardDimensions,
  getCheckerY,
  getPointX,
  getBarY,
} from "./boardUtils";
import { BAR_POINT_BLACK, BAR_POINT_WHITE } from "@/utils/move-utils";

type Props = {
  arrowPairs: number[][];
  positionData: Position | null;
};

// Arrow geometry (marker units are in viewBox coordinates)
const ARROW_STROKE_WIDTH = 5;
const MARKER_SIZE = 6; // in multiples of the stroke width
const MARKER_VIEWBOX_SIZE = 8;
const ARROW_TIP_X = 6; // tip of the triangle path
const ARROW_REF_X = 1; // line ends slightly inside the head, so no seam shows
const MARKER_UNIT_PX = (MARKER_SIZE * ARROW_STROKE_WIDTH) / MARKER_VIEWBOX_SIZE;
// Distance from the line end to the tip, in board pixels
const ARROW_SHORTEN_BY = (ARROW_TIP_X - ARROW_REF_X) * MARKER_UNIT_PX;

export default function MoveArrows({ arrowPairs, positionData }: Props) {
  if (!positionData) return null;
  const { CHECKER_RADIUS, BAR_CENTER_X } = calculateBoardDimensions();

  const ghosts = [];
  const arrows = [];

  const ghostsPerPoint: Record<number, number> = {};
  const arrowsPerPoint: Record<number, number> = {};

  for (const pair of arrowPairs) {
    const from = pair[0];
    const to = pair[1];

    //ghost checkers
    const alreadyDrawn = ghostsPerPoint[from] ?? 0;

    let cx: number;
    let cy: number;

    if (from === BAR_POINT_WHITE || from === BAR_POINT_BLACK) {
      // ghost on the bar
      const color = from === BAR_POINT_WHITE ? "White" : "Black";
      const barCount =
        color === "White" ? positionData.barWhite : positionData.barBlack;
      cx = BAR_CENTER_X; // the constant from calculateBoardDimensions
      cy = getBarY(color, barCount + alreadyDrawn);
    } else {
      // ghost on a point
      const stackIndex = positionData.points[from].count + alreadyDrawn;
      cx = getPointX(from);
      cy = getCheckerY(from, stackIndex);
    }

    const isHitSpot = arrowPairs.some((otherPair) => otherPair[1] === from);

    ghosts.push(
      <circle
        key={`ghost-${from}-${alreadyDrawn}`}
        cx={cx}
        cy={cy}
        r={CHECKER_RADIUS - 2}
        fill="none"
        stroke={isHitSpot ? "red" : "white"}
        strokeWidth={4}
        strokeDasharray="7 3"
      />,
    );

    ghostsPerPoint[from] = alreadyDrawn + 1;

    //arrows
    if (to < 0 || to > 23) continue;

    const arrivedSoFar = arrowsPerPoint[to] ?? 0;

    const toStackIndex = Math.max(
      positionData.points[to].count - 1 - arrivedSoFar,
      0,
    );
    const toX = getPointX(to);
    const toY = getCheckerY(to, toStackIndex);

    // Shorten the line so the arrow tip lands exactly on the checker center
    const dx = toX - cx;
    const dy = toY - cy;
    const length = Math.sqrt(dx * dx + dy * dy);
    const lineEndX = toX - (dx / length) * ARROW_SHORTEN_BY;
    const lineEndY = toY - (dy / length) * ARROW_SHORTEN_BY;

    arrows.push(
      <line
        key={`arrow-${to}-${arrivedSoFar}`}
        x1={cx}
        y1={cy}
        x2={lineEndX}
        y2={lineEndY}
        stroke="green"
        strokeWidth={ARROW_STROKE_WIDTH}
        markerEnd="url(#arrowhead)"
      />,
    );

    arrowsPerPoint[to] = arrivedSoFar + 1;
  }

  return (
    <>
      <defs>
        <marker
          viewBox={`0 0 ${MARKER_VIEWBOX_SIZE} ${MARKER_VIEWBOX_SIZE}`}
          id="arrowhead"
          markerWidth={MARKER_SIZE}
          markerHeight={MARKER_SIZE}
          refX={ARROW_REF_X}
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L6,3 L0,6 Z" fill="green" />
        </marker>
      </defs>
      {ghosts}
      {arrows}
    </>
  );
}
