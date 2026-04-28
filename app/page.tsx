'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera } from './components/Camera'
import { Countdown } from './components/Countdown'
import { PhotoStrip } from './components/PhotoStrip'
import { FilterPanel } from './components/FilterPanel'
import { StickerPanel } from './components/StickerPanel'
import { StickerOverlay } from './components/StickerOverlay'
import { DownloadShareButtons } from './components/DownloadShareButtons'

type AppState = 'idle' | 'countdown' | 'preview'

interface Sticker {
  id: number
  emoji: string
  x: number
  y: number
}

export default function Page() {
  const [state, setState] = useState<AppState>('idle')
  const [photos, setPhotos] = useState<string[]>([])
  const [activeFilter, setActiveFilter] = useState('none')
  const [stickers, setStickers] = useState<Sticker[]>([])

  function handleCapture(photo: string) {
    const next = [...photos, photo]
    setPhotos(next)
    if (next.length < 4) {
      setState('countdown')
    } else {
      setState('preview')
    }
  }

  function handleRetake() {
    setPhotos([])
    setStickers([])
    setActiveFilter('none')
    setState('idle')
  }

  function addSticker(emoji: string) {
    setStickers((prev) => [
      ...prev,
      { id: Date.now(), emoji, x: 100, y: 100 }
    ])
  }

  function moveSticker(id: number, x: number, y: number) {
    setStickers((prev) => prev.map((s) => s.id === id ? { ...s, x, y } : s))
  }

  function removeSticker(id: number) {
    setStickers((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <AnimatePresence mode="wait">

        {/* ── IDLE: tampilan awal ── */}
        {state === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <h1 className="text-3xl font-bold text-center mb-6">📸 Rhenz Photobooth</h1>
            <Camera
              onStart={() => setState('countdown')}
              onCapture={handleCapture}
            />
          </motion.div>
        )}

        {/* ── COUNTDOWN ── */}
        {state === 'countdown' && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative"
          >
            <p className="text-center text-gray-400 mb-2">
              Foto {photos.length + 1} dari 4
            </p>
            <Camera
              onStart={() => {}}
              onCapture={handleCapture}
              autoCapture
            />
            <Countdown onCapture={() => {}} />
          </motion.div>
        )}

        {/* ── PREVIEW: hasil + filter + stiker + download ── */}
        {state === 'preview' && (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col lg:flex-row gap-8 items-start"
          >
            {/* Kiri: strip foto + stiker overlay */}
            <div className="relative">
              <PhotoStrip photos={photos} filter={activeFilter} />
              <StickerOverlay
                stickers={stickers}
                onMove={moveSticker}
                onRemove={removeSticker}
              />
            </div>

            {/* Kanan: kontrol */}
            <div className="flex flex-col gap-5 w-72">
              <h2 className="text-xl font-bold">✨ Edit & Simpan</h2>
              <FilterPanel
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
              />
              <StickerPanel onAddSticker={addSticker} />
              <DownloadShareButtons
                photos={photos}
                activeFilter={activeFilter}
              />
              <button
                onClick={handleRetake}
                className="w-full py-2 border border-zinc-600 rounded-xl text-gray-400 hover:text-white hover:border-zinc-400 transition text-sm"
              >
                🔄 Foto Ulang
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </main>
  )
}