import { Position } from "@/types/board";
import {
  BOARD_CONFIG,
  calculateBoardDimensions,
  getCheckerY,
  getPointX,
} from "./boardUtils";
import {
  BAR_POINT_BLACK,
  BAR_POINT_WHITE,
  isValidPoint,
} from "@/utils/move-utils";
import React, { useState } from "react";

type CalculatedDimensions = ReturnType<typeof calculateBoardDimensions>;
type BoardConfig = typeof BOARD_CONFIG;

type Props = {
  boardConfig: BoardConfig;
  positionData: Position | null;
  calculatedDimensions: CalculatedDimensions;
  selectedPoint: number | null; // Add this
  remainingDice: number[]; // Add this
  onCheckerClick: (pointIndex: number) => void;
};

export default function BoardCheckers({
  positionData,
  calculatedDimensions,
  boardConfig,
  selectedPoint,
  remainingDice,
  onCheckerClick,
}: Props) {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  if (!positionData) return;

  const {
    BOARD_HEIGHT,
    BAR_X_START_RELATIVE,
    BAR_WIDTH,
    CHECKER_RADIUS,
    VERTICAL_SPACING,
    STACK_OFFSET,
    MAX_STACK,
    CY_PADDING,
  } = calculatedDimensions;

  const FRAME_WIDTH = boardConfig.FRAME_WIDTH;
  const FRAME_WIDTH_X = boardConfig.FRAME_WIDTH_X;

  const pointsData = positionData?.points;
  const barWhite = positionData?.barWhite;
  const barBlack = positionData?.barBlack;

  const checkers = [];

  // const clearAllHighlights = () => {
  //   document.querySelectorAll('[data-point]').forEach(el => {
  //     (el as SVGCircleElement).style.stroke = '#000';
  //     (el as SVGCircleElement).style.strokeWidth = '1';
  //   })
  // }

  for (let i = 0; i < pointsData.length; i++) {
    const point = pointsData[i];

    if (point.count > 0) {
      // Calculate X position based on quadrant
      const cx = getPointX(i);

      const isClickable = isValidPoint(positionData, i, remainingDice);
      const isSelected = selectedPoint === i;
      const isHovered = hoveredPoint === i;
      const needsHighlight = isSelected || (isClickable && isHovered);

      for (let j = 0; j < point.count; j++) {
        // Calculate vertical position within the current stack
        const cy = getCheckerY(i, j);

        checkers.push(
          <circle
            key={`checker-${i}-${j}`}
            data-point={i}
            cx={cx}
            cy={cy}
            r={CHECKER_RADIUS}
            fill={point.owner === "White" ? "#FEEAA0" : "#444444"}
            stroke={needsHighlight ? "#facc15" : "#000"}
            strokeWidth={needsHighlight ? "3" : "1"}
            onMouseEnter={isClickable ? () => setHoveredPoint(i) : undefined}
            onMouseLeave={isClickable ? () => setHoveredPoint(null) : undefined}
            onClick={isClickable ? () => onCheckerClick(i) : undefined}
            style={{
              cursor: isClickable ? "pointer" : "default",
              transition: "stroke 0.15s ease, stroke-width 0.15s ease",
            }}
          />,
        );
      }
    }
  }

  const drawBarCheckers = (count: number, color: "White" | "Black") => {
    const isWhite = color === "White";
    const barPointIndex = isWhite ? BAR_POINT_WHITE : BAR_POINT_BLACK;
    const isClickable = isValidPoint(
      positionData,
      barPointIndex,
      remainingDice,
    );
    const isSelected = selectedPoint === barPointIndex;
    const isHovered = hoveredPoint === barPointIndex;
    const needsHighlight = isSelected || (isClickable && isHovered);

    const cyBase = isWhite
      ? FRAME_WIDTH + CHECKER_RADIUS + CY_PADDING
      : BOARD_HEIGHT - CHECKER_RADIUS + FRAME_WIDTH - CY_PADDING;

    for (let i = 0; i < count; i++) {
      const cx = FRAME_WIDTH_X + BAR_X_START_RELATIVE + BAR_WIDTH / 2;
      const stackNumber = Math.floor(i / MAX_STACK);
      const positionInStack = i % MAX_STACK;

      const cyStackOffset = isWhite
        ? stackNumber * STACK_OFFSET
        : -stackNumber * STACK_OFFSET;

      const cy = isWhite
        ? cyBase +
          VERTICAL_SPACING * positionInStack +
          cyStackOffset +
          CY_PADDING * i
        : cyBase -
          VERTICAL_SPACING * positionInStack +
          cyStackOffset -
          CY_PADDING * i;

      checkers.push(
        <circle
          key={`checker-bar${color}-${i}`}
          // data-point = {i}
          cx={cx}
          cy={cy}
          r={CHECKER_RADIUS}
          fill={isWhite ? "#FEEAA0" : "#444444"}
          stroke={needsHighlight ? "#facc15" : "#000"}
          strokeWidth={needsHighlight ? "3" : "1"}
          onMouseEnter={
            isClickable ? () => setHoveredPoint(barPointIndex) : undefined
          }
          onMouseLeave={isClickable ? () => setHoveredPoint(null) : undefined}
          onClick={
            isClickable ? () => onCheckerClick(barPointIndex) : undefined
          }
          style={{
            cursor: isClickable ? "pointer" : "default",
            transition: "stroke 0.15s ease, stroke-width 0.15s ease",
          }}
        />,
      );
    }
  };

  if (barWhite) drawBarCheckers(barWhite, "White");
  if (barBlack) drawBarCheckers(barBlack, "Black");

  return <>{checkers}</>;
}
