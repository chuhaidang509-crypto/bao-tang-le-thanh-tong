'use client'

import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'

export function Modal({
  open,
  onClose,
  labelledBy,
  children,
  className = 'max-w-5xl',
}: {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-3 md:p-6">
      <button type="button" aria-label="Đóng" className="absolute inset-0 bg-background/75 backdrop-blur-sm" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`relative max-h-[92vh] w-full overflow-y-auto rounded-sm border border-accent/60 bg-card text-card-foreground shadow-2xl outline-none ${className}`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full border border-accent/50 bg-card/90 text-card-foreground hover:bg-secondary"
        >
          <X className="size-5" aria-hidden />
        </button>
        {children}
      </div>
    </div>
  )
}
