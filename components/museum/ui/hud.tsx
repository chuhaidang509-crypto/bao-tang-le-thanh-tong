'use client'

import Image from 'next/image'
import { Map, MessageCircle, Music, Volume2, VolumeX, X } from 'lucide-react'
import { useState } from 'react'
import { ROOMS } from '@/lib/museum-data'
import { goToStop, nav, setUI, useUI } from '@/lib/museum-store'
import { NavControls } from './nav-controls'

function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'vi-VN'
  u.rate = 0.95
  const vi = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('vi'))
  if (vi) u.voice = vi
  window.speechSynthesis.speak(u)
}

function TopBar() {
  const roomIndex = useUI((s) => s.roomIndex)
  const musicOn = useUI((s) => s.musicOn)
  const [mapOpen, setMapOpen] = useState(false)
  const phase = useUI((s) => s.phase)
  const label = roomIndex >= 0 ? ROOMS[roomIndex].label : 'Sân trước'
  const title = roomIndex >= 0 ? ROOMS[roomIndex].title : phase === 'checked' ? 'Cổng đã mở – mời vào' : 'Cổng bán vé & soát vé'

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between gap-2 p-3 md:p-4">
      <div className="pointer-events-auto rounded-sm border border-accent/50 bg-card/85 px-4 py-2 text-card-foreground shadow-lg backdrop-blur">
        <p className="text-xs uppercase tracking-[0.2em] text-accent">{label}</p>
        <p className="font-serif font-semibold leading-snug">{title}</p>
      </div>
      <div className="pointer-events-auto flex gap-2">
        <button
          type="button"
          onClick={() => setUI({ musicOn: !musicOn })}
          aria-label={musicOn ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
          className="flex size-11 items-center justify-center rounded-full border border-accent/50 bg-card/85 text-card-foreground shadow-lg backdrop-blur"
        >
          {musicOn ? <Volume2 className="size-5" aria-hidden /> : <VolumeX className="size-5" aria-hidden />}
        </button>
        <div className="relative">
          <button
            type="button"
            onClick={() => setMapOpen((v) => !v)}
            aria-expanded={mapOpen}
            aria-label="Sơ đồ bảo tàng"
            className="flex size-11 items-center justify-center rounded-full border border-accent/50 bg-card/85 text-card-foreground shadow-lg backdrop-blur"
          >
            {mapOpen ? <X className="size-5" aria-hidden /> : <Map className="size-5" aria-hidden />}
          </button>
          {mapOpen && (
            <nav
              aria-label="Các gian trưng bày"
              className="absolute right-0 top-13 w-72 rounded-sm border border-accent/50 bg-card p-2 text-card-foreground shadow-2xl"
            >
              <p className="px-2 py-1 text-xs uppercase tracking-[0.2em] text-accent">Sơ đồ tham quan</p>
              <ol className="flex flex-col">
                {ROOMS.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      disabled={phase !== 'checked'}
                      onClick={() => {
                        goToStop(r.index)
                        setMapOpen(false)
                      }}
                      className={`flex w-full flex-col items-start rounded-sm px-2 py-2 text-left hover:bg-secondary disabled:opacity-50 ${roomIndex === r.index ? 'bg-secondary' : ''}`}
                    >
                      <span className="text-xs text-primary">{r.label}</span>
                      <span className="text-sm font-medium">{r.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
              {phase !== 'checked' && <p className="px-2 py-1 text-xs text-muted-foreground">Cần mua vé và soát vé để vào trong.</p>}
            </nav>
          )}
        </div>
      </div>
    </div>
  )
}

function GuidePanel() {
  const speech = useUI((s) => s.speech)
  const roomIndex = useUI((s) => s.roomIndex)
  const tourStop = useUI((s) => s.tourStop)
  const nearby = useUI((s) => s.nearby)
  const phase = useUI((s) => s.phase)
  const inside = roomIndex >= 0
  const next = inside ? Math.min(ROOMS.length - 1, Math.max(tourStop, roomIndex) + 1) : 0
  const atEnd = inside && Math.max(tourStop, roomIndex) >= ROOMS.length - 1 && tourStop >= ROOMS.length - 1

  return (
    <div className="pointer-events-auto flex w-full max-w-md flex-col gap-2">
      {speech && (
        <div className="relative flex gap-3 rounded-sm border border-accent/50 bg-card/90 p-3 text-card-foreground shadow-lg backdrop-blur">
          <div className="relative h-16 w-11 shrink-0 overflow-hidden rounded-sm bg-secondary">
            <Image src="/people/guide.png" alt="" fill sizes="44px" className="object-cover object-top" />
          </div>
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">{inside ? 'Hướng dẫn viên' : 'Thông báo'}</p>
            <p className="max-h-28 overflow-y-auto text-sm leading-relaxed">{speech}</p>
            <div className="mt-1 flex gap-3 text-xs">
              <button type="button" onClick={() => speak(speech)} className="flex items-center gap-1 text-primary underline-offset-2 hover:underline">
                <Music className="size-3" aria-hidden /> Nghe đọc
              </button>
              <button type="button" onClick={() => setUI({ speech: null })} className="text-muted-foreground hover:underline">
                Ẩn
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {phase === 'checked' && (
          <button
            type="button"
            onClick={() => {
              if (!inside) {
                nav.waypoints = [{ x: 0, z: nav.pos.z }, { x: 0, z: -2 }]
                nav.targetYaw = 0
                goToStop(0)
                return
              }
              goToStop(atEnd ? 0 : next)
            }}
            className="rounded-sm border border-accent bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg hover:brightness-110"
          >
            {!inside ? 'Vào sảnh chính' : atEnd ? 'Quay về sảnh chính' : `Theo hướng dẫn viên → ${ROOMS[next].label}`}
          </button>
        )}
        {nearby === 'seller' && (
          <button type="button" onClick={() => setUI({ dialog: 'seller' })} className="rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg">
            Mua vé tại quầy
          </button>
        )}
        {nearby === 'checker' && (
          <button type="button" onClick={() => setUI({ dialog: 'checker' })} className="rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg">
            Gặp nhân viên soát vé
          </button>
        )}
        {inside && (
          <button
            type="button"
            onClick={() => setUI({ chatOpen: true })}
            className={`flex items-center gap-2 rounded-sm border border-accent/60 bg-card/90 px-4 py-2 text-sm font-semibold text-card-foreground shadow-lg backdrop-blur ${nearby === 'guide' ? 'ring-2 ring-accent' : ''}`}
          >
            <MessageCircle className="size-4" aria-hidden /> Trò chuyện cùng hướng dẫn viên
          </button>
        )}
      </div>
    </div>
  )
}

export function Hud() {
  const started = useUI((s) => s.started)
  if (!started) return null
  return (
    <>
      <TopBar />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col-reverse items-stretch gap-3 p-3 md:flex-row md:items-end md:justify-between md:p-4">
        <GuidePanel />
        <div className="self-center md:self-end">
          <NavControls />
        </div>
      </div>
    </>
  )
}
