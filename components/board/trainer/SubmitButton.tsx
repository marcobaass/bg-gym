import Button from "@/components/ui/Button";
import { Position } from "@/types/board";

export default function SubmitButton({
  current,
  handleSubmitMove,
  handleSubmitCubeDecision,
  disabled,
}: {
  current: Position | null;
  handleSubmitMove: () => void;
  handleSubmitCubeDecision: () => void;
  disabled: boolean;
}) {
  return (
    <Button
      onClick={
        current?.analysisType === "Move"
          ? handleSubmitMove
          : handleSubmitCubeDecision
      }
      disabled={disabled}
      className="pointer-events-auto"
      aria-label="Submit"
      variant="confirm"
    >
      <span className="text-xl font-bold">{"\u2713"}</span>
    </Button>
  );
}
