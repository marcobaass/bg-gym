import { Color } from "@/types/board";

export const BOARD_CONFIG = {
  VIEW_WIDTH: 1000,
  VIEW_HEIGHT: 800,
  FRAME_WIDTH: 20,
  FRAME_WIDTH_X: 80,
  POINT_HEIGHT_RATIO: 2 / 5,
};

export function calculateBoardDimensions() {
  const BOARD_WIDTH = BOARD_CONFIG.VIEW_WIDTH - 2 * BOARD_CONFIG.FRAME_WIDTH_X;
  const BOARD_HEIGHT = BOARD_CONFIG.VIEW_HEIGHT - 2 * BOARD_CONFIG.FRAME_WIDTH;
  const POINT_WIDTH = BOARD_WIDTH / 13;
  const BAR_WIDTH = POINT_WIDTH;
  const POINT_HEIGHT = BOARD_HEIGHT * BOARD_CONFIG.POINT_HEIGHT_RATIO;
  const BAR_X_START_RELATIVE = BOARD_WIDTH / 2 - BAR_WIDTH / 2;
  const CHECKER_RADIUS = (POINT_WIDTH * 0.8) / 2;
  const VERTICAL_SPACING = CHECKER_RADIUS * 2;
  const STACK_OFFSET = CHECKER_RADIUS * 0.5;
  const MAX_STACK = 5;
  const CY_PADDING = 4;
  const FRAME_WIDTH_X = BOARD_CONFIG.FRAME_WIDTH_X;
  const BAR_CENTER_X = FRAME_WIDTH_X + BAR_X_START_RELATIVE + BAR_WIDTH / 2;

  return {
    BOARD_WIDTH,
    BOARD_HEIGHT,
    POINT_WIDTH,
    BAR_WIDTH,
    POINT_HEIGHT,
    BAR_X_START_RELATIVE,
    CHECKER_RADIUS,
    VERTICAL_SPACING,
    STACK_OFFSET,
    MAX_STACK,
    CY_PADDING,
    FRAME_WIDTH_X,
    BAR_CENTER_X,
  };
}

export function getPointX(pointIndex: number): number {
  const { BOARD_WIDTH, POINT_WIDTH, BAR_WIDTH, BAR_X_START_RELATIVE } =
    calculateBoardDimensions();
  const FRAME_WIDTH_X = BOARD_CONFIG.FRAME_WIDTH_X;

  // Calculate X position
  if (pointIndex <= 5) {
    return (
      FRAME_WIDTH_X +
      BOARD_WIDTH -
      POINT_WIDTH * (pointIndex - 0.5) -
      POINT_WIDTH
    );
  } else if (pointIndex <= 11) {
    return (
      FRAME_WIDTH_X + BOARD_WIDTH - BAR_WIDTH - POINT_WIDTH * (pointIndex + 0.5)
    );
  } else if (pointIndex <= 17) {
    const offset = pointIndex - 12;
    return FRAME_WIDTH_X + POINT_WIDTH * (offset + 0.5);
  } else {
    const offset = pointIndex - 18;
    return (
      FRAME_WIDTH_X +
      BAR_X_START_RELATIVE +
      BAR_WIDTH +
      POINT_WIDTH * (offset + 0.5)
    );
  }
}

export function getCheckerY(pointIndex: number, stackIndex: number): number {
  const FRAME_WIDTH = BOARD_CONFIG.FRAME_WIDTH;
  const {
    CHECKER_RADIUS,
    CY_PADDING,
    BOARD_HEIGHT,
    MAX_STACK,
    STACK_OFFSET,
    VERTICAL_SPACING,
  } = calculateBoardDimensions();
  let cyBase;
  const isTopHalf = pointIndex >= 12;

  if (isTopHalf) {
    // Top half: start from top, stack downward
    cyBase = FRAME_WIDTH + CHECKER_RADIUS + CY_PADDING;
  } else {
    // Bottom half: start from bottom, stack upward
    cyBase = BOARD_HEIGHT - CHECKER_RADIUS + FRAME_WIDTH - CY_PADDING;
  }

  const stackNumber = Math.floor(stackIndex / MAX_STACK);
  const positionInStack = stackIndex % MAX_STACK;

  // Apply vertical offset for additional stacks (overlapping)
  const cyStackOffset = isTopHalf
    ? stackNumber * STACK_OFFSET // Shift down for top half
    : -stackNumber * STACK_OFFSET; // Shift up for bottom half

  // Calculate vertical position within the current stack
  const cy = isTopHalf
    ? cyBase +
      VERTICAL_SPACING * positionInStack +
      cyStackOffset +
      CY_PADDING * stackIndex
    : cyBase -
      VERTICAL_SPACING * positionInStack +
      cyStackOffset -
      CY_PADDING * stackIndex;

  return cy;
}

export function getBarY(color: Color, stackIndex: number): number {
  const isWhite = color === "White";
  const FRAME_WIDTH = BOARD_CONFIG.FRAME_WIDTH;
  const {
    CHECKER_RADIUS,
    CY_PADDING,
    BOARD_HEIGHT,
    MAX_STACK,
    STACK_OFFSET,
    VERTICAL_SPACING,
  } = calculateBoardDimensions();
  const cyBase = isWhite
    ? FRAME_WIDTH + CHECKER_RADIUS + CY_PADDING
    : BOARD_HEIGHT - CHECKER_RADIUS + FRAME_WIDTH - CY_PADDING;

  const stackNumber = Math.floor(stackIndex / MAX_STACK);
  const positionInStack = stackIndex % MAX_STACK;

  const cyStackOffset = isWhite
    ? stackNumber * STACK_OFFSET
    : -stackNumber * STACK_OFFSET;

  return isWhite
    ? cyBase +
        VERTICAL_SPACING * positionInStack +
        cyStackOffset +
        CY_PADDING * stackIndex
    : cyBase -
        VERTICAL_SPACING * positionInStack +
        cyStackOffset -
        CY_PADDING * stackIndex;
}
