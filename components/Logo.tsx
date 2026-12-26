/** The Leafront mark: a leaf with a doorway. Keep in step with app/icon.svg. */
export default function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M2 30V16A14 14 0 0 1 16 2h14v14a14 14 0 0 1-14 14V14h-2a6 6 0 0 0-6 6v10z" fill="#22c55e" />
    </svg>
  );
}
