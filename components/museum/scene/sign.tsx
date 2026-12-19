'use client'

import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

type Line = { text: string; size: number; color?: string; weight?: number }

type SignProps = {
  lines: Line[]
  width: number
  height: number
  background?: string
  border?: string
  position?: [number, number, number]
  rotation?: [number, number, number]
  pxPerUnit?: number
}

function fontFamily() {
  if (typeof window === 'undefined') return 'serif'
  const v = getComputedStyle(document.documentElement).getPropertyValue('--font-serif-vn').trim()
  return v ? `${v}, serif` : 'serif'
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(' ')
  const out: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > maxWidth && line) {
      out.push(line)
      line = w
    } else line = test
  }
  if (line) out.push(line)
  return out
}

export function Sign({
  lines,
  width,
  height,
  background = '#3b1410',
  border = '#c99a4b',
  position,
  rotation,
  pxPerUnit = 256,
}: SignProps) {
  const canvas = useMemo(() => {
    if (typeof document === 'undefined') return null
    const c = document.createElement('canvas')
    c.width = Math.round(width * pxPerUnit)
    c.height = Math.round(height * pxPerUnit)
    return c
  }, [width, height, pxPerUnit])

  const texture = useMemo(() => {
    if (!canvas) return null
    const t = new THREE.CanvasTexture(canvas)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }, [canvas])

  const key = JSON.stringify(lines)

  useEffect(() => {
    if (!canvas || !texture) return
    const draw = () => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const W = canvas.width
      const H = canvas.height
      ctx.fillStyle = background
      ctx.fillRect(0, 0, W, H)
      const b = Math.max(4, Math.round(H * 0.04))
      ctx.strokeStyle = border
      ctx.lineWidth = b
      ctx.strokeRect(b, b, W - b * 2, H - b * 2)
      ctx.lineWidth = Math.max(1, b / 3)
      ctx.strokeRect(b * 2.4, b * 2.4, W - b * 4.8, H - b * 4.8)

      const family = fontFamily()
      const rendered: { text: string; px: number; color: string; weight: number }[] = []
      for (const l of lines) {
        const px = l.size * pxPerUnit
        ctx.font = `${l.weight ?? 600} ${px}px ${family}`
        for (const t of wrap(ctx, l.text, W - b * 8)) {
          rendered.push({ text: t, px, color: l.color ?? '#f3dfb2', weight: l.weight ?? 600 })
        }
      }
      const total = rendered.reduce((s, r) => s + r.px * 1.3, 0)
      let y = (H - total) / 2
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      for (const r of rendered) {
        ctx.font = `${r.weight} ${r.px}px ${family}`
        ctx.fillStyle = r.color
        ctx.fillText(r.text, W / 2, y + r.px * 0.12)
        y += r.px * 1.3
      }
      texture.needsUpdate = true
    }
    draw()
    document.fonts?.ready.then(draw)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvas, texture, key, background, border])

  if (!texture) return null
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial map={texture} roughness={0.7} metalness={0.05} />
    </mesh>
  )
}
