import { ComponentProps } from "react";

export default function Input({ ...rest }: ComponentProps<"input">) {
  return (
    <input
      className="h-11 w-full px-3 rounded-[10px] bg-ground border border-line text-base text-fg focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
      {...rest}
    />
  );
}
