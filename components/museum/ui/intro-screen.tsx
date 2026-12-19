'use client'

import Image from 'next/image'
import { OUTSIDE_SPEECH } from '@/lib/museum-data'
import { setUI, useUI } from '@/lib/museum-store'

export function IntroScreen() {
  const started = useUI((s) => s.started)
  if (started) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      <Image src="/art/trieu-dinh.jpg" alt="" fill priority className="object-cover opacity-50" />
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative mx-4 flex max-w-2xl flex-col items-center gap-6 rounded-sm border border-accent/60 bg-card/90 px-6 py-10 text-center shadow-2xl md:px-12">
        <p className="font-serif text-sm tracking-[0.35em] text-accent">BẢO TÀNG SỐ</p>
        <h1 className="text-balance font-serif text-3xl font-bold leading-tight text-card-foreground md:text-5xl">
          Bảo tàng những cuộc cải cách của vua Lê Thánh Tông
        </h1>
        <div className="h-px w-24 bg-accent" />
        <p className="text-pretty leading-relaxed text-muted-foreground">
          Hành trình ngược dòng thời gian về Đại Việt thế kỷ XV – thời Hồng Đức thịnh trị. Mua vé, qua cổng soát vé
          và theo chân hướng dẫn viên qua sảnh chính cùng năm gian trưng bày.
        </p>
        <ul className="grid w-full gap-2 text-left text-sm leading-relaxed text-muted-foreground md:grid-cols-2">
          <li>Giữ nút mũi tên hoặc phím W A S D để đi lại, quay trái / phải</li>
          <li>Kéo chuột / vuốt màn hình để nhìn xung quanh</li>
          <li>Nhấp vào tranh để xem hình và thông tin</li>
          <li>Nhấp vào hướng dẫn viên để trò chuyện</li>
        </ul>
        <button
          type="button"
          onClick={() => setUI({ started: true, speech: OUTSIDE_SPEECH })}
          className="rounded-sm border border-accent bg-primary px-8 py-3 font-serif text-lg font-semibold tracking-wide text-primary-foreground shadow-lg transition hover:brightness-110"
        >
          Bước vào bảo tàng
        </button>
        <p className="text-xs text-muted-foreground">Có nhạc nền – bạn có thể tắt ở góc trên bên phải.</p>
      </div>
    </div>
  )
}
