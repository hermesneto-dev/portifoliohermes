import type { HTMLAttributes } from "react";
import { cn } from "../lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement>;

export default function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card text-card-foreground transition-colors duration-300",
        className,
      )}
      {...props}
    />
  );
}
