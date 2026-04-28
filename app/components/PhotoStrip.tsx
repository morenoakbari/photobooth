'use client'

interface PhotoStripProps {
  photos: string[]
  filter?: string
}

export function PhotoStrip({ photos, filter = 'none' }: PhotoStripProps) {
  return (
    <div className="flex flex-col gap-2 bg-white p-4 rounded-xl shadow-lg">
      {photos.map((photo, i) => (
        <img
          key={i}
          src={photo}
          alt={`Foto ${i + 1}`}
          className="w-64 h-auto rounded"
          style={{ filter }}
        />
      ))}
    </div>
  )
}