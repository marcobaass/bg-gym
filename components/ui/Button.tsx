import { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "confirm" | "light";

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
};

const variantClasses = {
  primary: "px-5 bg-accent text-accent-fg font-semibold hover:bg-accent-hover",
  secondary:
    "px-5 bg-raised border border-line text-fg font-medium hover:border-fg-muted",
  ghost: "px-4 text-fg-muted font-medium hover:text-fg",
  confirm: "px-5 bg-ok text-accent-fg font-semibold hover:bg-ok-hover",
  light: "px-5 bg-fg text-ground font-semibold hover:bg-white",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`h-11 text-base rounded-[10px] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 disabled:bg-raised disabled:text-fg-disabled enabled:cursor-pointer ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
