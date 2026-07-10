import * as React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circle" | "rect" | "card";
  lines?: number;
}

function Skeleton({ className, variant = "rect", lines = 1, ...props }: SkeletonProps) {
  if (variant === "text") {
    return (
      <div className={cn("flex flex-col gap-2", className)}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-4 rounded-lg shimmer",
              i === lines - 1 && lines > 1 && "w-3/4"
            )}
          />
        ))}
      </div>
    );
  }

  if (variant === "circle") {
    return (
      <div
        className={cn("rounded-full shimmer", className)}
        {...props}
      />
    );
  }

  if (variant === "card") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-border p-6 flex flex-col gap-4",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl shimmer shrink-0" />
          <div className="flex flex-col gap-2 flex-1">
            <div className="h-4 rounded-lg shimmer" />
            <div className="h-3 rounded-lg shimmer w-2/3" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-3 rounded-lg shimmer" />
          <div className="h-3 rounded-lg shimmer" />
          <div className="h-3 rounded-lg shimmer w-4/5" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn("rounded-xl shimmer", className)}
      {...props}
    />
  );
}

// ---- Skeleton Grid (for lists) ----
interface SkeletonGridProps {
  count?: number;
  variant?: SkeletonProps["variant"];
  className?: string;
  itemClassName?: string;
}

function SkeletonGrid({
  count = 3,
  variant = "card",
  className,
  itemClassName,
}: SkeletonGridProps) {
  return (
    <div className={cn("grid gap-4", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} variant={variant} className={itemClassName} />
      ))}
    </div>
  );
}

export { Skeleton, SkeletonGrid };
