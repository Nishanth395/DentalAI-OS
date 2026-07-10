import { cn } from "@/lib/utils";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
  as?: "section" | "div" | "article" | "main";
  size?: "sm" | "md" | "lg" | "xl" | "full";
  paddingY?: boolean;
}

const sizeMap = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
};

export function SectionContainer({
  children,
  className,
  innerClassName,
  id,
  as: Tag = "section",
  size = "xl",
  paddingY = true,
}: SectionContainerProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "w-full",
        paddingY && "py-16 md:py-24",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto w-full px-4 sm:px-6 lg:px-8",
          sizeMap[size],
          innerClassName
        )}
      >
        {children}
      </div>
    </Tag>
  );
}
