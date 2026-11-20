import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  pending?: boolean;
};

export function Button({ variant = "primary", pending = false, disabled, children, ...props }: ButtonProps) {
  return (
    <button className={variant === "secondary" ? "button secondary" : "button"} disabled={disabled || pending} {...props}>
      {pending ? "Please wait…" : children}
    </button>
  );
}
