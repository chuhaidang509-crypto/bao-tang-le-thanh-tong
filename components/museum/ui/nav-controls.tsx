'use client'

import { ArrowDown, ArrowUp, RotateCcw, RotateCw } from 'lucide-react'
import { useEffect } from 'react'
import { nav } from '@/lib/museum-store'

type Dir = keyof typeof nav.held

const KEYMAP: Record<string, Dir> = {
  ArrowUp: 'forward',
  KeyW: 'forward',
  ArrowDown: 'back',
  KeyS: 'back',
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
}

function HoldButton({ dir, label, children }: { dir: Dir; label: string; children: React.ReactNode }) {
  const start = (e: React.PointerEvent) => {
    e.preventDefault()
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    nav.held[dir] = true
  }
  const stop = () => {
    nav.held[dir] = false
  }
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onPointerDown={start}
      onPointerUp={stop}
      onPointerCancel={stop}
      onPointerLeave={stop}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (nav.held[dir] = true)}
      onKeyUp={() => stop()}
      onContextMenu={(e) => e.preventDefault()}
      className="flex size-14 select-none items-center justify-center rounded-full border border-accent/50 bg-card/85 text-card-foreground shadow-lg backdrop-blur transition active:scale-95 active:bg-primary active:text-primary-foreground md:size-12"
    >
      {children}
    </button>
  )
}

export function NavControls() {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return
      const d = KEYMAP[e.code]
      if (d) {
        e.preventDefault()
        nav.held[d] = true
      }
    }
    const up = (e: KeyboardEvent) => {
      const d = KEYMAP[e.code]
      if (d) nav.held[d] = false
    }
    const blur = () => {
      nav.held = { forward: false, back: false, left: false, right: false }
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', blur)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', blur)
    }
  }, [])

  return (
    <div className="pointer-events-auto grid grid-cols-3 grid-rows-2 gap-2" role="group" aria-label="Điều khiển di chuyển">
      <div />
      <HoldButton dir="forward" label="Tiến lên">
        <ArrowUp className="size-6" aria-hidden />
      </HoldButton>
      <div />
      <HoldButton dir="left" label="Quay trái">
        <RotateCcw className="size-6" aria-hidden />
      </HoldButton>
      <HoldButton dir="back" label="Lùi lại">
        <ArrowDown className="size-6" aria-hidden />
      </HoldButton>
      <HoldButton dir="right" label="Quay phải">
        <RotateCw className="size-6" aria-hidden />
      </HoldButton>
    </div>
  )
}
