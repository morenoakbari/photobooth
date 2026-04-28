'use client'

interface FilterPanelProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
}

const FILTERS: { label: string; value: string; preview: string }[] = [
  { label: 'Normal',    value: 'none',                                          preview: '🌈' },
  { label: 'B&W',       value: 'grayscale(100%)',                               preview: '⬛' },
  { label: 'Vintage',   value: 'sepia(70%) contrast(110%) brightness(90%)',     preview: '🟫' },
  { label: 'Vivid',     value: 'saturate(200%) contrast(120%)',                 preview: '🔴' },
  { label: 'Soft',      value: 'brightness(110%) contrast(90%)',                preview: '🩷' },
  { label: 'Cool',      value: 'hue-rotate(180deg) saturate(120%)',             preview: '🔵' },
]

export function FilterPanel({ activeFilter, onFilterChange }: FilterPanelProps) {
  return (
    <div className="w-full">
      <p className="text-sm text-gray-400 mb-2 font-medium">🎨 Filter</p>
      <div className="flex gap-2 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border
              ${activeFilter === f.value
                ? 'bg-pink-500 text-white border-pink-500'
                : 'bg-zinc-800 text-gray-300 border-zinc-700 hover:border-pink-400'
              }`}
          >
            {f.preview} {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}