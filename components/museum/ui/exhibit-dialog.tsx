'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback } from 'react'
import { ALL_EXHIBITS, ROOMS } from '@/lib/museum-data'
import { setUI, useUI } from '@/lib/museum-store'
import { Modal } from './modal'

export function ExhibitDialog() {
  const id = useUI((s) => s.selectedExhibitId)
  const close = useCallback(() => setUI({ selectedExhibitId: null }), [])
  const exhibit = ALL_EXHIBITS.find((e) => e.id === id)
  const siblings = exhibit ? ALL_EXHIBITS.filter((e) => e.roomIndex === exhibit.roomIndex) : []
  const pos = exhibit ? siblings.findIndex((e) => e.id === exhibit.id) : -1
  const room = exhibit ? ROOMS[exhibit.roomIndex] : null

  return (
    <Modal open={!!exhibit} onClose={close} labelledBy="exhibit-title">
      {exhibit && room && (
        <div className="grid md:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-square w-full bg-secondary">
            <Image src={exhibit.image} alt={exhibit.title} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-4 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              {room.label} · {room.title}
            </p>
            <h2 id="exhibit-title" className="text-balance font-serif text-2xl font-bold leading-tight md:text-3xl">
              {exhibit.title}
            </h2>
            <p className="font-serif italic text-primary">{exhibit.subtitle}</p>
            <div className="h-px w-16 bg-accent" />
            <div className="flex flex-col gap-3 leading-relaxed text-muted-foreground">
              {exhibit.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="text-pretty">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between gap-2 pt-4">
              <button
                type="button"
                disabled={pos <= 0}
                onClick={() => setUI({ selectedExhibitId: siblings[pos - 1].id })}
                className="flex items-center gap-1 rounded-sm border border-border px-3 py-2 text-sm hover:bg-secondary disabled:opacity-40"
              >
                <ChevronLeft className="size-4" aria-hidden /> Hiện vật trước
              </button>
              <span className="text-sm text-muted-foreground">
                {pos + 1}/{siblings.length}
              </span>
              <button
                type="button"
                disabled={pos >= siblings.length - 1}
                onClick={() => setUI({ selectedExhibitId: siblings[pos + 1].id })}
                className="flex items-center gap-1 rounded-sm border border-border px-3 py-2 text-sm hover:bg-secondary disabled:opacity-40"
              >
                Hiện vật sau <ChevronRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
