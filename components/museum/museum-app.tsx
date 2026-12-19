'use client'

import dynamic from 'next/dynamic'
import { ExhibitDialog } from './ui/exhibit-dialog'
import { GuideChat } from './ui/guide-chat'
import { Hud } from './ui/hud'
import { IntroScreen } from './ui/intro-screen'
import { MusicPlayer } from './ui/music-player'
import { TicketDialogs } from './ui/ticket-dialogs'

const MuseumCanvas = dynamic(() => import('./museum-canvas'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 flex items-center justify-center bg-background font-serif text-foreground">
      Đang mở cửa bảo tàng…
    </div>
  ),
})

export function MuseumApp() {
  return (
    <>
      <MuseumCanvas />
      <Hud />
      <ExhibitDialog />
      <TicketDialogs />
      <GuideChat />
      <MusicPlayer />
      <IntroScreen />
    </>
  )
}
