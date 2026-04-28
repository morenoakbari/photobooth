'use client'

const STICKERS = ['⭐', '🌸', '🎀', '🔥', '💫', '🌈', '🩷', '😎', '🎉', '🍀', '💎', '🌙']

interface StickerPanelProps {
  onAddSticker: (sticker: string) => void
}

export function StickerPanel({ onAddSticker }: StickerPanelProps) {
  return (
    <div className="w-full">
      <p className="text-sm text-gray-400 mb-2 font-medium">🪄 Stiker</p>
      <div className="flex gap-2 flex-wrap">
        {STICKERS.map((s) => (
          <button
            key={s}
            onClick={() => onAddSticker(s)}
            className="text-2xl hover:scale-125 transition-transform active:scale-95"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}