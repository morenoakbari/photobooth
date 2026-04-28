'use client'

import { useState } from 'react'

interface Sticker {
  id: number
  emoji: string
  x: number
  y: number
}

interface StickerOverlayProps {
  stickers: Sticker[]
  onMove: (id: number, x: number, y: number) => void
  onRemove: (id: number) => void
}

export function StickerOverlay({ stickers, onMove, onRemove }: StickerOverlayProps) {
  const [dragging, setDragging] = useState<number | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  function handleMouseDown(e: React.MouseEvent, id: number) {
    e.preventDefault()
    const sticker = stickers.find((s) => s.id === id)!
    setDragging(id)
    setOffset({ x: e.clientX - sticker.x, y: e.clientY - sticker.y })
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (dragging === null) return
    onMove(dragging, e.clientX - offset.x, e.clientY - offset.y)
  }

  function handleMouseUp() {
    setDragging(null)
  }

  return (
    <div
      className="absolute inset-0"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {stickers.map((s) => (
        <div
          key={s.id}
          style={{ left: s.x, top: s.y, position: 'absolute', cursor: 'grab', userSelect: 'none' }}
          onMouseDown={(e) => handleMouseDown(e, s.id)}
        >
          <span className="text-4xl select-none">{s.emoji}</span>
          <button
            onClick={() => onRemove(s.id)}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}