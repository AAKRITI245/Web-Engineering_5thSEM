
export function Card({ className = "", ...props }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface p-6 shadow-sm transition-colors duration-300 ${className}`}
      {...props}
    />
  );
}
