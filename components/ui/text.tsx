import { cn } from "@/lib/utils";

export function Text({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("font-sans leading-7 text-muted-foreground", className)}
      {...props}
    />
  );
}
