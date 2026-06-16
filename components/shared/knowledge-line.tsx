interface KnowledgeLineProps {
  className?: string;
}

export function KnowledgeLine({ className }: KnowledgeLineProps) {
  return (
    <div
      className={["flex items-center gap-4 text-border", className].join(" ")}
    >
      <div className="h-px flex-1 bg-border" />

      <div className="size-2 rounded-full bg-primary" />

      <div className="h-px w-24 bg-border" />

      <div className="size-2 rounded-full bg-secondary" />

      <div className="h-px w-32 bg-border" />

      <div className="size-2 rounded-full bg-primary" />

      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
