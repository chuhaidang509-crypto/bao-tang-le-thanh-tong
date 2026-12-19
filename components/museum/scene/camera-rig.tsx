'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EYE_HEIGHT, getUI, nav, roomIndexAt, setUI, tryMove } from '@/lib/museum-store'

const MOVE_SPEED = 3.2
const TURN_SPEED = 1.7
const AUTO_SPEED = 4.2

function angleDiff(a: number, b: number) {
  let d = (b - a) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return d
}

export function CameraRig() {
  const { camera } = useThree()
  const smooth = useRef({ x: nav.pos.x, z: nav.pos.z, yaw: nav.yaw, bob: 0 })
  const look = useRef({ yaw: 0, pitch: 0 })

  useEffect(() => {
    camera.rotation.order = 'YXZ'
  }, [camera])

  // drag to look around
  useEffect(() => {
    const el = document.getElementById('museum-canvas')
    if (!el) return
    let dragging = false
    let moved = 0
    let lx = 0
    let ly = 0
    const down = (e: PointerEvent) => {
      dragging = true
      moved = 0
      lx = e.clientX
      ly = e.clientY
    }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lx
      const dy = e.clientY - ly
      moved += Math.abs(dx) + Math.abs(dy)
      lx = e.clientX
      ly = e.clientY
      if (moved > 4) {
        nav.yaw += dx * 0.0042
        nav.targetYaw = null
        look.current.pitch = THREE.MathUtils.clamp(look.current.pitch + dy * 0.003, -0.5, 0.45)
      }
    }
    const up = () => (dragging = false)
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const ui = getUI()
    const paused = !ui.started || ui.selectedExhibitId || ui.dialog
    const h = nav.held
    let walking = false

    if (!paused) {
      if (h.left) nav.yaw += TURN_SPEED * dt
      if (h.right) nav.yaw -= TURN_SPEED * dt
      if (h.left || h.right) nav.targetYaw = null

      const dir = (h.forward ? 1 : 0) - (h.back ? 1 : 0)
      if (dir !== 0) {
        nav.waypoints = []
        const fx = -Math.sin(nav.yaw)
        const fz = -Math.cos(nav.yaw)
        tryMove(nav.pos.x + fx * dir * MOVE_SPEED * dt, nav.pos.z + fz * dir * MOVE_SPEED * dt)
        walking = true
      } else if (nav.waypoints.length) {
        const wp = nav.waypoints[0]
        const dx = wp.x - nav.pos.x
        const dz = wp.z - nav.pos.z
        const d = Math.hypot(dx, dz)
        if (d < 0.05) nav.waypoints.shift()
        else {
          const s = Math.min(d, AUTO_SPEED * dt)
          nav.pos = { x: nav.pos.x + (dx / d) * s, z: nav.pos.z + (dz / d) * s }
          walking = true
        }
      }

      if (nav.targetYaw !== null) {
        const diff = angleDiff(nav.yaw, nav.targetYaw)
        nav.yaw += diff * Math.min(1, dt * 3)
        if (Math.abs(diff) < 0.002) nav.targetYaw = null
      }
    }

    const s = smooth.current
    s.x = THREE.MathUtils.damp(s.x, nav.pos.x, 9, dt)
    s.z = THREE.MathUtils.damp(s.z, nav.pos.z, 9, dt)
    s.yaw += angleDiff(s.yaw, nav.yaw) * Math.min(1, dt * 10)
    s.bob = walking ? s.bob + dt * 9 : THREE.MathUtils.damp(s.bob, Math.round(s.bob / Math.PI) * Math.PI, 6, dt)
    look.current.yaw = s.yaw

    camera.position.set(s.x, EYE_HEIGHT + Math.sin(s.bob) * 0.025, s.z)
    camera.rotation.set(-look.current.pitch * 0.6, s.yaw, 0)

    // world awareness
    const room = roomIndexAt(nav.pos.z)
    const distSeller = Math.hypot(nav.pos.x + 6.2, nav.pos.z - 13)
    const distChecker = Math.hypot(nav.pos.x - 3, nav.pos.z - 9.2)
    const distGuide = Math.hypot(nav.pos.x - nav.guide.x, nav.pos.z - nav.guide.z)
    const nearby =
      room < 0 && distSeller < 3.6 ? 'seller' : room < 0 && distChecker < 3.4 && nav.pos.z > 8 ? 'checker' : distGuide < 3.4 ? 'guide' : null
    setUI({ roomIndex: room, nearby })
  })

  return null
}
