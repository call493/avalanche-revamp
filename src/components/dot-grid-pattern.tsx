import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface DotGridPatternProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export const DotGridPattern = forwardRef<HTMLDivElement, DotGridPatternProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="dot-grid-pattern"
      className={cn("av-dot-grid relative isolate overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  ),
);

DotGridPattern.displayName = "DotGridPattern";
