import { Move, CubeOptionRow, BestCubeAction } from "@/types/board";
import { Position, Category } from "@/types/board";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Select from "@/components/ui/Select";

type EditAction = "" | "move" | "delete";

type Props = {
  result: Move | undefined;
  bestMoves: Move[];
  currentPositionIndex: number;
  positionData: Position[];
  score: number;
  totalScore: number;
  cubeOptions?: CubeOptionRow[];
  cubePoints?: number;
  handleNextPosition: () => void;
  handleSessionDone: () => void;
  isConfirmed: boolean;
  categories: Category[];
  currentCategoryId: string | null;
  onMovePosition: (targetCategoryId: string) => void;
  onDeletePosition: () => void;
  canEditPosition: boolean;
  onPreviewMove: (hoveredRank: number | null) => void;
};

function getMistakeClass(equityDiff: number): string {
  if (equityDiff <= 0.02) {
    return "bg-ok/25";
  } else if (equityDiff < 0.08) {
    return "bg-warn/25";
  } else {
    return "bg-bad/25";
  }
}

function getMistakeSymbol(equityDiff: number): string {
  if (equityDiff <= 0.02) {
    return "\u2713";
  } else if (equityDiff < 0.08) {
    return "?";
  } else {
    return "??";
  }
}

function formatEquityLoss(equityDiff: number): string {
  return (-equityDiff).toFixed(3);
}

export default function ResultsSidePanel({
  result,
  bestMoves,
  currentPositionIndex,
  positionData,
  score,
  totalScore,
  cubeOptions,
  cubePoints,
  handleNextPosition,
  handleSessionDone,
  isConfirmed,
  categories,
  currentCategoryId,
  onMovePosition,
  onDeletePosition,
  canEditPosition,
  onPreviewMove,
}: Props) {
  const currentPosition = positionData[currentPositionIndex];
  const bestEntry = currentPosition?.cubeActions.find(
    (a): a is BestCubeAction => "bestAction" in a,
  );
  const bestActionText = bestEntry?.bestAction;
  const [editAction, setEditAction] = useState<EditAction>("");
  const [isEditing, setIsEditing] = useState(false);
  const [targetCategoryId, setTargetCategoryId] = useState<string | null>(null);

  const handleEditAction = (action: EditAction) => {
    if (action === "move") {
      if (targetCategoryId) {
        onMovePosition(targetCategoryId);
      }
    } else if (action === "delete") {
      if (confirm("Are you sure you want to delete this position?")) {
        onDeletePosition();
      } else {
        return;
      }
    }
    setIsEditing(false);
    setEditAction("");
    setTargetCategoryId(null);
  };

  return (
    <div className="w-full text-sm @md:text-base">
      <div className="w-full bg-surface @md:p-6 p-4 border border-line rounded-[10px]">
        {/* Heading */}
        <div className="flex items-baseline gap-2 mb-2">
          <h2 className="text-lg font-semibold">
            Position {currentPositionIndex + 1} of {positionData.length}
          </h2>
          <p className="ml-auto font-mono text-fg-muted text-sm">
            Score: {totalScore}
          </p>
        </div>

        {/* Progressbar */}

        <div className="h-1 rounded-full bg-line" aria-hidden="true">
          <div
            className="h-1 rounded-full bg-accent"
            style={{
              width: `${((currentPositionIndex + 1) / positionData.length) * 100}%`,
            }}
          ></div>
        </div>

        {/* Edit Position */}
        {canEditPosition ? (
          !isEditing ? (
            <div className="w-full">
              <Button variant="secondary" onClick={() => setIsEditing(true)}>
                Edit
              </Button>
            </div>
          ) : (
            <div className="flex gap-4 flex-col">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="edit-position"
                  className="text-sm text-fg-muted"
                >
                  Edit Position
                </label>
                <Select
                  name="edit"
                  id="edit-position"
                  value={editAction}
                  onChange={(e) => setEditAction(e.target.value as EditAction)}
                >
                  <option value="">Select an action</option>
                  <option value="move">move</option>
                  <option value="delete">delete</option>
                </Select>
              </div>

              {editAction === "move" && (
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="target-category"
                    className="text-sm text-fg-muted"
                  >
                    Move to category
                  </label>
                  <Select
                    name="target-category"
                    id="target-category"
                    value={targetCategoryId ?? ""}
                    onChange={(e) => setTargetCategoryId(e.target.value)}
                  >
                    <option value="">Select a category</option>
                    {categories
                      .filter((category) => category.id !== currentCategoryId)
                      .map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                  </Select>
                </div>
              )}

              <div className="flex gap-2">
                <Button
                  variant="primary"
                  disabled={
                    !editAction || (editAction === "move" && !targetCategoryId)
                  }
                  onClick={() => handleEditAction(editAction)}
                >
                  Apply
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setIsEditing(false);
                    setEditAction("");
                    setTargetCategoryId(null);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )
        ) : null}

        {isConfirmed && (
          <>
            {currentPosition?.analysisEngine && (
              <p className="text-sm mb-2">
                Analysis: {currentPosition.analysisEngine}
              </p>
            )}
            <ul className="flex flex-col gap-1">
              {cubeOptions && cubeOptions.length > 0
                ? cubeOptions.map((opt) => {
                    return (
                      <li
                        key={opt.label}
                        className={`flex gap-1.5 rounded-md px-3 py-2 ${opt.isUserOption ? getMistakeClass(opt.equityDiff) : ""}`}
                      >
                        <p>{opt.label}</p>
                        <div className="flex gap-1.5 ml-auto font-mono shrink-0 tabular-nums">
                          <p>{formatEquityLoss(opt.equityDiff)}</p>
                          <p
                            className={`min-w-5 ${opt.isUserOption ? "font-semibold" : "text-fg-muted"}`}
                          >
                            {getMistakeSymbol(opt.equityDiff)}
                          </p>
                        </div>
                      </li>
                    );
                  })
                : bestMoves.map((bestMove) => {
                    const isUserMove = bestMove.rank === result?.rank;
                    const equityDiff = bestMoves[0].equity - bestMove.equity;
                    return (
                      <li
                        key={bestMove.rank}
                        onMouseEnter={() => onPreviewMove(bestMove.rank)}
                        onMouseLeave={() => onPreviewMove(null)}
                        onClick={() => onPreviewMove(bestMove.rank)}
                        className={`flex gap-1.5 rounded-md px-3 py-2 cursor-pointer transition-colors ${isUserMove ? getMistakeClass(equityDiff) : "hover:bg-fg/15"}`}
                      >
                        <p className="min-w-5 tabular-nums text-fg-muted shrink-0">
                          {bestMove.rank}.
                        </p>
                        <p>
                          {bestMove.move
                            .map((move) => {
                              const from = move[0] < 0 ? "Bar" : move[0];
                              const to =
                                move[1] === 25 || move[1] === -1
                                  ? "Off"
                                  : move[1];
                              return `${from}/${to}`;
                            })
                            .join(", ")}
                        </p>
                        <div className="flex gap-1.5 ml-auto font-mono shrink-0 tabular-nums">
                          <p>{formatEquityLoss(equityDiff)}</p>
                          <p
                            className={`min-w-5 ${isUserMove ? "font-semibold" : "text-fg-muted"}`}
                          >
                            {getMistakeSymbol(equityDiff)}
                          </p>
                        </div>
                        {bestMove.engine !== currentPosition.analysisEngine && (
                          <p className="text-xs text-fg-muted">
                            {bestMove.engine}
                          </p>
                        )}
                      </li>
                    );
                  })}
            </ul>
          </>
        )}
        {bestActionText && isConfirmed && <p>Best Choice: {bestActionText}</p>}
        {isConfirmed && (
          <div>
            <h3>
              Points:{" "}
              {cubeOptions && cubeOptions.length > 0 ? cubePoints : score}
            </h3>
            {currentPositionIndex === positionData.length - 1 ? (
              <Button onClick={handleSessionDone}>Done</Button>
            ) : (
              <Button onClick={handleNextPosition}>Next</Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
