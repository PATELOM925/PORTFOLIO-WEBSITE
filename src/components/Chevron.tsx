const paths = {
  left: "M11 4 5 8l6 4",
  right: "M5 4l6 4-6 4",
  down: "M4 5l4 6 4-6",
};

export function Chevron({ direction, className }: {
  direction: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={paths[direction]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
