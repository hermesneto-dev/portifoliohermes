import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost";
  size?: "default" | "small" | "icon";
};

const variants = {
  primary: "border-transparent bg-primary text-primary-foreground hover:opacity-85",
  outline: "border-border bg-transparent text-foreground hover:bg-secondary",
  ghost: "border-transparent bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground",
};

const sizes = {
  default: "h-10 px-4 text-sm",
  small: "h-9 px-3 text-xs",
  icon: "size-9 p-0",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "default", type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});

export default Button;
