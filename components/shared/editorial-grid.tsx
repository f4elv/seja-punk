export function EditorialGrid() {
  return (
    <div
      className="
        pointer-events-none
        absolute
        inset-0
        -z-10
        opacity-40

        bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)]
        bg-[size:64px_64px]
      "
    />
  );
}
