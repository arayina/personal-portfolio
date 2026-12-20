import type { ComponentPropsWithoutRef, PointerEvent } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends ComponentPropsWithoutRef<"div"> {
  interactive?: boolean;
}

/**
 * Glassmorphic container with a pointer-tracking radial spotlight driven purely
 * via CSS custom properties so hover updates stay off the React render path.
 */
export function SpotlightCard({
  children,
  className,
  interactive = true,
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (interactive) {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn("spotlight-card rounded-3xl", className)}
      {...props}
    >
      {children}
    </div>
  );
}
