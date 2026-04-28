// Helper: load image dari dataURL
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export function captureFrame(video: HTMLVideoElement): string {
  const canvas = document.createElement('canvas')
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  canvas.getContext('2d')!.drawImage(video, 0, 0)
  return canvas.toDataURL('image/jpeg', 0.9)
}

// ← filter sekarang jadi parameter opsional
export async function createPhotoStrip(
  photos: string[],
  filter: string = 'none'
): Promise<string> {
  const W = 400, H = 300, GAP = 12, PAD = 20
  const canvas = document.createElement('canvas')
  canvas.width = W + PAD * 2
  canvas.height = (H + GAP) * photos.length + PAD * 2
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Terapkan filter ke canvas
  ctx.filter = filter

  for (let i = 0; i < photos.length; i++) {
    const img = await loadImage(photos[i])
    const y = PAD + i * (H + GAP)
    ctx.drawImage(img, PAD, y, W, H)
  }

  return canvas.toDataURL('image/png')
}