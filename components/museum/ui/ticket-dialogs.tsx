'use client'

import Image from 'next/image'
import { useCallback, useState } from 'react'
import { setUI, useUI } from '@/lib/museum-store'
import { Modal } from './modal'

const TICKETS = [
  { type: 'Vé người lớn', price: '40.000đ' },
  { type: 'Vé học sinh – sinh viên', price: '20.000đ' },
  { type: 'Vé trẻ em dưới 6 tuổi', price: 'Miễn phí' },
]

function TicketStub({ type, price, code, stamped }: { type: string; price: string; code: string; stamped?: boolean }) {
  return (
    <div className="relative flex overflow-hidden rounded-sm border-2 border-dashed border-primary bg-secondary text-secondary-foreground">
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs tracking-[0.2em] text-primary">BẢO TÀNG LÊ THÁNH TÔNG</p>
        <p className="font-serif text-lg font-bold">{type}</p>
        <p className="text-sm">Giá: {price}</p>
      </div>
      <div className="flex w-28 flex-col items-center justify-center border-l-2 border-dashed border-primary p-3">
        <p className="text-xs">Số vé</p>
        <p className="font-mono text-sm font-bold">{code}</p>
      </div>
      {stamped && (
        <span className="absolute right-24 top-3 -rotate-12 rounded-sm border-2 border-primary px-2 py-1 font-serif text-sm font-bold text-primary">
          ĐÃ SOÁT
        </span>
      )}
    </div>
  )
}

function Speaker({ image, name, role, children }: { image: string; name: string; role: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-sm bg-secondary">
        <Image src={image} alt={name} fill sizes="80px" className="object-contain object-top" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-xs uppercase tracking-[0.2em] text-accent">{role}</p>
        <p className="font-serif font-semibold">{name}</p>
        <p className="leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  )
}

export function TicketDialogs() {
  const dialog = useUI((s) => s.dialog)
  const phase = useUI((s) => s.phase)
  const ticket = useUI((s) => s.ticket)
  const [choice, setChoice] = useState(0)
  const close = useCallback(() => setUI({ dialog: null }), [])

  return (
    <>
      <Modal open={dialog === 'seller'} onClose={close} labelledBy="seller-title" className="max-w-lg">
        <div className="flex flex-col gap-5 p-6">
          <h2 id="seller-title" className="font-serif text-2xl font-bold">
            Quầy bán vé
          </h2>
          <Speaker image="/people/seller1.png" name="Chị Lan & chị Mai" role="Nhân viên bán vé">
            {ticket
              ? 'Quý khách đã có vé rồi ạ. Xin mời quý khách sang bên phải cổng để nhân viên soát vé nhé!'
              : 'Kính chào quý khách! Quý khách muốn mua loại vé nào ạ?'}
          </Speaker>
          {ticket ? (
            <TicketStub {...ticket} stamped={phase === 'checked'} />
          ) : (
            <>
              <fieldset className="flex flex-col gap-2">
                <legend className="sr-only">Chọn loại vé</legend>
                {TICKETS.map((t, i) => (
                  <label
                    key={t.type}
                    className={`flex cursor-pointer items-center justify-between rounded-sm border px-4 py-3 ${choice === i ? 'border-primary bg-secondary' : 'border-border'}`}
                  >
                    <span className="flex items-center gap-3">
                      <input type="radio" name="ticket" checked={choice === i} onChange={() => setChoice(i)} className="accent-primary" />
                      {t.type}
                    </span>
                    <span className="font-semibold">{t.price}</span>
                  </label>
                ))}
              </fieldset>
              <button
                type="button"
                onClick={() => {
                  const t = TICKETS[choice]
                  const code = `HD-${Math.floor(1460 + Math.random() * 8000)}`
                  setUI({
                    ticket: { ...t, code },
                    phase: 'has-ticket',
                    speech: 'Cảm ơn quý khách! Mời quý khách mang vé đến nhân viên soát vé ở bên phải cổng chính.',
                  })
                }}
                className="rounded-sm bg-primary px-4 py-3 font-semibold text-primary-foreground hover:brightness-110"
              >
                Mua vé
              </button>
            </>
          )}
        </div>
      </Modal>

      <Modal open={dialog === 'checker'} onClose={close} labelledBy="checker-title" className="max-w-lg">
        <div className="flex flex-col gap-5 p-6">
          <h2 id="checker-title" className="font-serif text-2xl font-bold">
            Soát vé
          </h2>
          <Speaker image="/people/checker.png" name="Anh Minh" role="Nhân viên soát vé">
            {phase === 'no-ticket' && 'Xin lỗi quý khách, quý khách vui lòng mua vé tại quầy bán vé phía bên trái trước khi vào bảo tàng ạ.'}
            {phase === 'has-ticket' && 'Xin quý khách vui lòng cho tôi kiểm tra vé.'}
            {phase === 'checked' && 'Vé hợp lệ. Cổng đã mở, chúc quý khách có một chuyến tham quan thú vị!'}
          </Speaker>
          {ticket && <TicketStub {...ticket} stamped={phase === 'checked'} />}
          {phase === 'has-ticket' && (
            <button
              type="button"
              onClick={() =>
                setUI({
                  phase: 'checked',
                  speech: 'Cổng đã mở! Mời quý khách đi thẳng vào toà bảo tàng, hướng dẫn viên đang chờ ở sảnh chính.',
                })
              }
              className="rounded-sm bg-primary px-4 py-3 font-semibold text-primary-foreground hover:brightness-110"
            >
              Trình vé
            </button>
          )}
          {phase !== 'has-ticket' && (
            <button type="button" onClick={close} className="rounded-sm border border-border px-4 py-3 hover:bg-secondary">
              Đóng
            </button>
          )}
        </div>
      </Modal>
    </>
  )
}
