'use client'

import { useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import { ROOM_DEPTH, ROOM_HALF_WIDTH, roomCenterZ, type Exhibit, type Slot } from '@/lib/museum-data'
import { setUI } from '@/lib/museum-store'
import { Sign } from './sign'

function slotTransform(slot: Slot, roomIndex: number, large: boolean) {
  const c = roomCenterZ(roomIndex)
  const wx = ROOM_HALF_WIDTH - 0.16
  const fz = c - ROOM_DEPTH / 2 + 0.16
  const y = large ? 2.45 : 2.3
  const map: Record<Slot, { p: [number, number, number]; r: number }> = {
    L: { p: [-wx, y, c], r: Math.PI / 2 },
    R: { p: [wx, y, c], r: -Math.PI / 2 },
    L1: { p: [-wx, y, c + 2.6], r: Math.PI / 2 },
    L2: { p: [-wx, y, c - 2.6], r: Math.PI / 2 },
    R1: { p: [wx, y, c + 2.6], r: -Math.PI / 2 },
    R2: { p: [wx, y, c - 2.6], r: -Math.PI / 2 },
    FL: { p: [-4.45, y, fz], r: 0 },
    FR: { p: [4.45, y, fz], r: 0 },
    F: { p: [0, y, fz], r: 0 },
  }
  return map[slot]
}

export function Painting({ exhibit, roomIndex }: { exhibit: Exhibit; roomIndex: number }) {
  const texture = useTexture(exhibit.image)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  const large = roomIndex === 0
  const size = large ? 3.1 : exhibit.slot.startsWith('F') ? 2.6 : 2.5
  const { p, r } = slotTransform(exhibit.slot, roomIndex, large)
  const [hover, setHover] = useState(false)
  const glow = useRef<THREE.MeshStandardMaterial>(null)

  useFrame((_, dt) => {
    if (glow.current) {
      glow.current.emissiveIntensity = THREE.MathUtils.damp(glow.current.emissiveIntensity, hover ? 0.9 : 0.0, 8, dt)
    }
  })

  return (
    <group position={p} rotation={[0, r, 0]}>
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[size + 0.42, size + 0.42, 0.08]} />
        <meshStandardMaterial ref={glow} color="#4a2a14" emissive="#c99a4b" emissiveIntensity={0} roughness={0.45} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.025]}>
        <boxGeometry args={[size + 0.16, size + 0.16, 0.04]} />
        <meshStandardMaterial color="#b88a3e" roughness={0.35} metalness={0.7} />
      </mesh>
      <mesh
        position={[0, 0, 0.05]}
        onClick={(e) => {
          e.stopPropagation()
          setUI({ selectedExhibitId: exhibit.id })
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHover(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHover(false)
          document.body.style.cursor = 'auto'
        }}
      >
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial map={texture} roughness={0.75} emissive="#ffffff" emissiveMap={texture} emissiveIntensity={0.35} />
      </mesh>
      {/* picture lamp */}
      <mesh position={[0, size / 2 + 0.42, 0.18]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, size * 0.45, 12]} />
        <meshStandardMaterial color="#b88a3e" metalness={0.8} roughness={0.3} emissive="#ffd08a" emissiveIntensity={0.4} />
      </mesh>
      <Sign
        position={[0, -size / 2 - 0.5, 0.04]}
        width={Math.min(2.4, size)}
        height={0.5}
        pxPerUnit={300}
        background="#efe2c4"
        border="#7a1f16"
        lines={[
          { text: exhibit.title, size: 0.12, weight: 700, color: '#3b1410' },
          { text: 'Nhấp vào tranh để xem chi tiết', size: 0.075, weight: 500, color: '#7a1f16' },
        ]}
      />
    </group>
  )
}
