'use client'

import { createPhotoStrip } from '../utils/canvas'

interface DownloadShareProps {
  photos: string[]
  activeFilter: string
}

export function DownloadShareButtons({ photos, activeFilter }: DownloadShareProps) {
  async function handleDownload() {
    const stripUrl = await createPhotoStrip(photos, activeFilter)
    const a = document.createElement('a')
    a.href = stripUrl
    a.download = `photobooth-${Date.now()}.png`
    a.click()
  }

  async function handleShare() {
    try {
      const stripUrl = await createPhotoStrip(photos, activeFilter)
      const blob = await (await fetch(stripUrl)).blob()
      const file = new File([blob], 'photobooth.png', { type: 'image/png' })
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Photobooth hasil foto!' })
      } else {
        alert('Share tidak didukung di browser ini, gunakan Download saja ya!')
      }
    } catch (err) {
      console.error('Share gagal:', err)
    }
  }

  return (
    <div className="flex gap-3 w-full">
      <button
        onClick={handleDownload}
        className="flex-1 py-2.5 bg-white text-black rounded-xl font-semibold hover:bg-gray-100 transition"
      >
        ⬇️ Download
      </button>
      <button
        onClick={handleShare}
        className="flex-1 py-2.5 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 transition"
      >
        🔗 Share
      </button>
    </div>
  )
}