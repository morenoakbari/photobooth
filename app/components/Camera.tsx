'use client'

import { useEffect, useRef } from 'react'
import { captureFrame } from '../utils/canvas'

interface CameraProps {
  onStart: () => void
  onCapture?: (photo: string) => void
  autoCapture?: boolean
}

export function Camera({ onStart, onCapture, autoCapture = false }: CameraProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: { width: 1280, height: 720, facingMode: 'user' } })
      .then((stream) => {
        if (videoRef.current) videoRef.current.srcObject = stream
      })

    return () => {
      const stream = videoRef.current?.srcObject as MediaStream
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  // Auto capture setelah countdown selesai
  useEffect(() => {
    if (!autoCapture) return
    const timer = setTimeout(() => {
      if (videoRef.current && onCapture) {
        onCapture(captureFrame(videoRef.current))
      }
    }, 3200) // sedikit lebih dari 3 detik countdown
    return () => clearTimeout(timer)
  }, [autoCapture, onCapture])

  return (
    <div className="relative">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="rounded-xl w-[640px] max-w-full"
      />
      {!autoCapture && (
        <button
          onClick={() => { onStart(); }}
          className="mt-4 w-full py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-xl font-bold text-lg transition"
        >
          📸 Mulai Foto (4 foto)
        </button>
      )}
    </div>
  )
}