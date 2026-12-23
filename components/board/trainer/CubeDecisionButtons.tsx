import clsx from "clsx";
import { Color } from "@/types/board";
import { CubeDecision } from "@/types/board";

export default function CubeDecisionButtons({
  isCubePosition,
  cubeDecisions,
  setCubeDecision,
  cubeDecision,
  userColor,
  isRedouble,
}: {
  isCubePosition: boolean;
  cubeDecisions: CubeDecision[];
  setCubeDecision: (decision: CubeDecision) => void;
  cubeDecision: CubeDecision | null;
  userColor: Color;
  isRedouble: boolean;
}) {
  function getCubeButtonLabel(
    decision: CubeDecision,
    isRedouble: boolean,
  ): string {
    const action = isRedouble ? "Redouble" : "Double";

    switch (decision) {
      case "No Double":
        return isRedouble ? "No redouble" : "No double";
      case "Double/Take":
        return `${action}/Take`; // "Double/Take" or "Redouble/Take"
      case "Double/Pass":
        return `${action}/Pass`; // "Double/Pass" or "Redouble/Pass"
    }
  }

  return (
    <div className="flex flex-col gap-1">
      {isCubePosition && (
        <>
          <div className="flex items-center gap-2 mb-1 text-fg-muted">
            <span
              className={clsx(
                "size-4 shrink-0 rounded-full border-2",
                userColor === "White"
                  ? "bg-checker-light border-checker-light-rim"
                  : "bg-checker-dark border-checker-dark-rim",
              )}
              aria-hidden="true"
            ></span>
            <p>{userColor}&apos;s cube decision</p>
          </div>
          {cubeDecisions.map((decision) => (
            <button
              key={decision}
              type="button"
              onClick={() => setCubeDecision(decision)}
              aria-pressed={cubeDecision === decision}
              className={clsx(
                "h-11 px-3 rounded-md border text-left font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
                cubeDecision === decision
                  ? "border-accent bg-accent/15 text-fg"
                  : "border-line bg-raised text-fg hover:border-fg-muted",
              )}
            >
              {getCubeButtonLabel(decision, isRedouble)}
            </button>
          ))}
        </>
      )}
    </div>
  );
}
