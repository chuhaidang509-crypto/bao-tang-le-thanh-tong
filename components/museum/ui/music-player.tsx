'use client'

import { useEffect, useRef } from 'react'
import { useUI } from '@/lib/museum-store'

const VIDEO_ID = 'X-Xxqt6Xdio'

export function MusicPlayer() {
  const started = useUI((s) => s.started)
  const musicOn = useUI((s) => s.musicOn)
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const win = frame.current?.contentWindow
    if (!win) return
    win.postMessage(
      JSON.stringify({ event: 'command', func: musicOn ? 'playVideo' : 'pauseVideo', args: [] }),
      '*',
    )
  }, [musicOn])

  if (!started) return null
  return (
    <iframe
      ref={frame}
      title="Nhạc nền bảo tàng"
      aria-hidden
      tabIndex={-1}
      className="pointer-events-none fixed bottom-0 right-0 size-px opacity-0"
      src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&loop=1&playlist=${VIDEO_ID}&controls=0&enablejsapi=1&playsinline=1`}
      allow="autoplay; encrypted-media"
    />
  )
}
