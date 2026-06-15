import { cn } from "@/lib/utils";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
}

export function Heading({
  as: Component = "h2",
  className,
  ...props
}: HeadingProps) {
  return (
    <Component
      className={cn(
        "font-display font-extrabold tracking-tight text-balance",
        className,
      )}
      {...props}
    />
  );
}
