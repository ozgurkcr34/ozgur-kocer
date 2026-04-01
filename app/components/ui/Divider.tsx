export default function Divider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`cobalt-rule w-full ${className}`}
      aria-hidden="true"
    />
  )
}
