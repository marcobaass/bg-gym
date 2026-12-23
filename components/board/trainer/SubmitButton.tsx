import Button from "@/components/ui/Button";

export default function SubmitButton({
  handleSubmitMove,
  disabled,
}: {
  handleSubmitMove: () => void;
  disabled: boolean;
}) {
  return (
    <Button
      onClick={handleSubmitMove}
      disabled={disabled}
      className="pointer-events-auto"
      aria-label="Submit"
      variant="confirm"
    >
      <span className="text-xl font-bold">{"\u2713"}</span>
    </Button>
  );
}
