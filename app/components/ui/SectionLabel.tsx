interface SectionLabelProps {
  number: string
  title: string
}

export default function SectionLabel({ number, title }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 mb-14">
      <span className="font-mono text-xs text-cobalt tracking-widest">{number}</span>
      <div className="h-px w-8 bg-cobalt opacity-50" aria-hidden="true" />
      <span className="font-mono text-xs text-parchment-dim tracking-widest uppercase">
        {title}
      </span>
    </div>
  )
}
