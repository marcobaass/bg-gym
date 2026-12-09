import { ComponentProps } from "react";

export default function Button({
  children,
  ...rest
}: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="h-11 px-5 bg-accent text-base text-accent-fg font-semibold
      rounded-[10px] hover:bg-accent-hover focus-visible:outline-2
      focus-visible:outline-accent focus-visible:outline-offset-2"
      {...rest}
    >
      {children}
    </button>
  );
}
