'use client'

import { useSyncExternalStore } from 'react'
import { DOOR_HALF_WIDTH, ROOMS, ROOM_DEPTH, roomCenterZ } from './museum-data'

export type Phase = 'no-ticket' | 'has-ticket' | 'checked'
export type Nearby = 'seller' | 'checker' | 'guide' | null
export type Ticket = { type: string; price: string; code: string }

export type UIState = {
  started: boolean
  phase: Phase
  ticket: Ticket | null
  nearby: Nearby
  roomIndex: number
  selectedExhibitId: string | null
  dialog: 'seller' | 'checker' | null
  chatOpen: boolean
  musicOn: boolean
  speech: string | null
  tourStop: number
}

let state: UIState = {
  started: false,
  phase: 'no-ticket',
  ticket: null,
  nearby: null,
  roomIndex: -1,
  selectedExhibitId: null,
  dialog: null,
  chatOpen: false,
  musicOn: true,
  speech: null,
  tourStop: -1,
}

const listeners = new Set<() => void>()

export function setUI(patch: Partial<UIState>) {
  const next = { ...state, ...patch }
  const changed = (Object.keys(patch) as (keyof UIState)[]).some((k) => state[k] !== next[k])
  if (!changed) return
  state = next
  listeners.forEach((l) => l())
}

export function getUI() {
  return state
}

export function useUI<T>(selector: (s: UIState) => T): T {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => selector(state),
    () => selector(state),
  )
}

type Point = { x: number; z: number }

export const nav = {
  pos: { x: 0, z: 21 } as Point,
  yaw: 0,
  targetYaw: null as number | null,
  held: { forward: false, back: false, left: false, right: false },
  waypoints: [] as Point[],
  guide: { x: -1.8, z: -3.2 } as Point,
  guideTarget: { x: -1.8, z: -3.2 } as Point,
}

export const EYE_HEIGHT = 1.65
const BODY = 0.4
const LAST_Z = -(ROOMS.length * ROOM_DEPTH)

const PARTITIONS = [0, ...ROOMS.map((_, i) => -(i + 1) * ROOM_DEPTH).slice(0, -1)]

function blocked(x: number, z: number): boolean {
  if (z > 24 || z < LAST_Z + BODY) return true
  if (z > 0.4) {
    if (Math.abs(x) > 13.4) return true
    // gate line
    if (Math.abs(z - 8) < BODY) {
      if (Math.abs(x) > DOOR_HALF_WIDTH - 0.35) return true
      if (getUI().phase !== 'checked') return true
    }
    // ticket booth
    if (x < -6.3 && x > -10 && z > 11 && z < 15) return true
    return false
  }
  if (Math.abs(x) > 7 - BODY) return true
  for (const w of PARTITIONS) {
    if (Math.abs(z - w) < BODY && Math.abs(x) > DOOR_HALF_WIDTH - 0.35) return true
  }
  return false
}

export function tryMove(nx: number, nz: number) {
  const { x, z } = nav.pos
  if (!blocked(nx, nz)) {
    nav.pos = { x: nx, z: nz }
  } else if (!blocked(nx, z)) {
    nav.pos = { x: nx, z }
  } else if (!blocked(x, nz)) {
    nav.pos = { x, z: nz }
  }
}

export function roomIndexAt(z: number) {
  if (z > 0) return -1
  return Math.min(ROOMS.length - 1, Math.floor(-z / ROOM_DEPTH))
}

export function goToStop(stop: number) {
  const idx = Math.max(0, Math.min(ROOMS.length - 1, stop))
  const c = roomCenterZ(idx)
  const target = { x: 0, z: c + 4.5 }
  const path: Point[] = []
  if (Math.abs(nav.pos.x) > 0.3) path.push({ x: 0, z: nav.pos.z })
  path.push(target)
  nav.waypoints = path
  nav.targetYaw = 0
  nav.guideTarget = { x: -1.7, z: c + 1.6 }
  setUI({ tourStop: idx, speech: ROOMS[idx].guideSpeech })
}
