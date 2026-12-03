export interface SectionHeadingProps {
  index: string
  label: string
  title: string
  note?: string
}

export function SectionHeading({ index, label, title, note }: SectionHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="text-[11px] uppercase tracking-[0.35em] text-stone-500">
          ({index}) — {label}
        </p>
        <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] md:text-6xl">
          {title}
        </h2>
      </div>
      {note ? (
        <p className="max-w-xs text-xs leading-relaxed text-stone-500 md:text-right">
          {note}
        </p>
      ) : null}
    </div>
  )
}
