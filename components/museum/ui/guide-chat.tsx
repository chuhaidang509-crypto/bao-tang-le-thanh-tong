'use client'

import { useChat } from '@ai-sdk/react'
import Image from 'next/image'
import { Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ROOMS } from '@/lib/museum-data'
import { getUI, setUI, useUI } from '@/lib/museum-store'

const SUGGESTIONS = [
  'Vua Lê Thánh Tông là ai?',
  'Luật Hồng Đức có gì tiến bộ?',
  '13 đạo thừa tuyên là gì?',
  'Hội Tao Đàn gồm những ai?',
]

export function GuideChat() {
  const open = useUI((s) => s.chatOpen)
  const roomIndex = useUI((s) => s.roomIndex)
  const [input, setInput] = useState('')
  const { messages, sendMessage, status, error } = useChat()
  const listRef = useRef<HTMLDivElement>(null)
  const busy = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const send = (text: string) => {
    const t = text.trim()
    if (!t || busy) return
    sendMessage({ text: t }, { body: { roomIndex: getUI().roomIndex } })
    setInput('')
  }

  if (!open) return null
  const roomName = roomIndex >= 0 ? `${ROOMS[roomIndex].label} · ${ROOMS[roomIndex].title}` : 'Sân trước bảo tàng'

  return (
    <aside
      aria-label="Trò chuyện cùng hướng dẫn viên"
      className="fixed inset-x-2 bottom-2 top-16 z-30 flex flex-col overflow-hidden rounded-sm border border-accent/60 bg-card text-card-foreground shadow-2xl md:inset-x-auto md:right-4 md:top-20 md:bottom-4 md:w-96"
    >
      <header className="flex items-center gap-3 border-b border-border bg-primary px-4 py-3 text-primary-foreground">
        <div className="relative size-11 shrink-0 overflow-hidden rounded-full border border-accent bg-secondary">
          <Image src="/people/guide.png" alt="" fill sizes="44px" className="object-cover object-top" />
        </div>
        <div className="flex-1">
          <h2 className="font-serif font-semibold">Hướng dẫn viên Thu Hà</h2>
          <p className="text-xs opacity-80">{roomName}</p>
        </div>
        <button
          type="button"
          aria-label="Đóng trò chuyện"
          onClick={() => setUI({ chatOpen: false })}
          className="flex size-8 items-center justify-center rounded-full hover:bg-primary-foreground/15"
        >
          <X className="size-5" aria-hidden />
        </button>
      </header>
      <div ref={listRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
        <div className="max-w-[85%] rounded-sm bg-secondary px-3 py-2 text-sm leading-relaxed text-secondary-foreground">
          Xin chào! Tôi là Thu Hà, hướng dẫn viên của bảo tàng. Quý khách muốn tìm hiểu điều gì về vua Lê Thánh Tông
          và các cuộc cải cách thời Hồng Đức?
        </div>
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[85%] whitespace-pre-wrap rounded-sm px-3 py-2 text-sm leading-relaxed ${
              m.role === 'user' ? 'self-end bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
            }`}
          >
            {m.parts.map((p, i) => (p.type === 'text' ? <span key={i}>{p.text}</span> : null))}
          </div>
        ))}
        {status === 'submitted' && <p className="text-sm italic text-muted-foreground">Hướng dẫn viên đang trả lời…</p>}
        {error && <p className="text-sm text-destructive">Xin lỗi, có lỗi kết nối. Quý khách vui lòng thử lại.</p>}
        {messages.length === 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-full border border-accent/60 px-3 py-1 text-xs hover:bg-secondary"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
      <form
        className="flex gap-2 border-t border-border p-3"
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
      >
        <label htmlFor="guide-input" className="sr-only">
          Câu hỏi cho hướng dẫn viên
        </label>
        <input
          id="guide-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.nativeEvent.isComposing || e.keyCode === 229)) e.preventDefault()
          }}
          placeholder="Hỏi hướng dẫn viên…"
          className="flex-1 rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Gửi"
          className="flex size-10 items-center justify-center rounded-sm bg-primary text-primary-foreground disabled:opacity-50"
        >
          <Send className="size-4" aria-hidden />
        </button>
      </form>
    </aside>
  )
}
