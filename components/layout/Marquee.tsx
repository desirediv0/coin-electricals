const items = [
  'Modular switches',
  'Smart LED lighting',
  'Manufacturing since 1989',
  'ISI · ISO · CE certified',
  'Atrio smart magnetic light',
  'Pan-India dealer network',
]

export function Marquee() {
  const loop = [...items, ...items]
  return (
    <div className="overflow-hidden bg-coin py-2" aria-label="Coin highlights">
      <p className="sr-only">{items.join(', ')}</p>
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-7 pr-7 eyebrow text-[10px] whitespace-nowrap text-white"
          >
            {item}
            <span className="text-white/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
