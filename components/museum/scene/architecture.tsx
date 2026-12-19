'use client'

import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import {
  DOOR_HALF_WIDTH,
  ROOMS,
  ROOM_DEPTH,
  ROOM_HALF_WIDTH,
  ROOM_HEIGHT,
  roomCenterZ,
} from '@/lib/museum-data'
import { getUI } from '@/lib/museum-store'
import { Sign } from './sign'

const LACQUER = '#7a1f16'
const GOLD = '#c99a4b'
const DARK_WOOD = '#3a2216'
const TOTAL_DEPTH = ROOMS.length * ROOM_DEPTH

function useTiled(url: string, rx: number, ry: number) {
  const base = useTexture(url)
  return useMemo(() => {
    const t = base.clone()
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(rx, ry)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    t.needsUpdate = true
    return t
  }, [base, rx, ry])
}

function Box({
  size,
  position,
  rotation,
  color,
  map,
  roughness = 0.85,
  metalness = 0,
}: {
  size: [number, number, number]
  position: [number, number, number]
  rotation?: [number, number, number]
  color?: string
  map?: THREE.Texture
  roughness?: number
  metalness?: number
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color ?? '#ffffff'} map={map} roughness={roughness} metalness={metalness} />
    </mesh>
  )
}

function Pillar({ x, z, h = ROOM_HEIGHT, r = 0.22 }: { x: number; z: number; h?: number; r?: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[r * 1.6, r * 1.8, 0.3, 20]} />
        <meshStandardMaterial color="#6b6259" roughness={0.9} />
      </mesh>
      <mesh position={[0, h / 2, 0]} castShadow>
        <cylinderGeometry args={[r, r, h, 24]} />
        <meshStandardMaterial color={LACQUER} roughness={0.35} metalness={0.1} />
      </mesh>
      <mesh position={[0, h - 0.15, 0]}>
        <cylinderGeometry args={[r * 1.25, r, 0.3, 24]} />
        <meshStandardMaterial color={GOLD} roughness={0.35} metalness={0.6} />
      </mesh>
    </group>
  )
}

function Lantern({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 1, 6]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh scale={[1, 1.15, 1]}>
        <sphereGeometry args={[0.32, 20, 16]} />
        <meshStandardMaterial color="#c23a1d" emissive="#ff6a2a" emissiveIntensity={1.6} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
        <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.36, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
        <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  )
}

function Bench({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Box size={[2.2, 0.1, 0.55]} position={[0, 0.48, 0]} color="#5a3420" roughness={0.6} />
      <Box size={[0.1, 0.45, 0.45]} position={[-0.95, 0.22, 0]} color={DARK_WOOD} />
      <Box size={[0.1, 0.45, 0.45]} position={[0.95, 0.22, 0]} color={DARK_WOOD} />
    </group>
  )
}

function Partition({ z, label, closed }: { z: number; label?: string; closed?: boolean }) {
  const wall = useTiled('/textures/wall.jpg', 2, 1.5)
  const W = ROOM_HALF_WIDTH
  const side = W - DOOR_HALF_WIDTH
  const doorH = 3.3
  if (closed) {
    return <Box size={[W * 2, ROOM_HEIGHT, 0.25]} position={[0, ROOM_HEIGHT / 2, z]} map={wall} />
  }
  return (
    <group>
      <Box size={[side, ROOM_HEIGHT, 0.25]} position={[-(DOOR_HALF_WIDTH + side / 2), ROOM_HEIGHT / 2, z]} map={wall} />
      <Box size={[side, ROOM_HEIGHT, 0.25]} position={[DOOR_HALF_WIDTH + side / 2, ROOM_HEIGHT / 2, z]} map={wall} />
      <Box
        size={[DOOR_HALF_WIDTH * 2, ROOM_HEIGHT - doorH, 0.25]}
        position={[0, doorH + (ROOM_HEIGHT - doorH) / 2, z]}
        map={wall}
      />
      {/* door frame */}
      <Box size={[0.22, doorH, 0.4]} position={[-DOOR_HALF_WIDTH, doorH / 2, z]} color={LACQUER} roughness={0.35} />
      <Box size={[0.22, doorH, 0.4]} position={[DOOR_HALF_WIDTH, doorH / 2, z]} color={LACQUER} roughness={0.35} />
      <Box size={[DOOR_HALF_WIDTH * 2 + 0.6, 0.3, 0.45]} position={[0, doorH + 0.1, z]} color={LACQUER} roughness={0.35} />
      {label && (
        <Sign
          position={[0, doorH + 0.85, z + 0.14]}
          width={4.6}
          height={0.95}
          lines={[{ text: label, size: 0.32, weight: 700 }]}
        />
      )}
    </group>
  )
}

export function Interior() {
  const floor = useTiled('/textures/floor.jpg', 4, (TOTAL_DEPTH / 14) * 4)
  const ceiling = useTiled('/textures/ceiling.jpg', 2, (TOTAL_DEPTH / 14) * 2)
  const wallSide = useTiled('/textures/wall.jpg', TOTAL_DEPTH / 6, 1.5)
  const W = ROOM_HALF_WIDTH

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, -TOTAL_DEPTH / 2]} receiveShadow>
        <planeGeometry args={[W * 2, TOTAL_DEPTH]} />
        <meshStandardMaterial map={floor} roughness={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, ROOM_HEIGHT, -TOTAL_DEPTH / 2]}>
        <planeGeometry args={[W * 2, TOTAL_DEPTH]} />
        <meshStandardMaterial map={ceiling} roughness={0.8} />
      </mesh>
      <Box size={[0.25, ROOM_HEIGHT, TOTAL_DEPTH]} position={[-W, ROOM_HEIGHT / 2, -TOTAL_DEPTH / 2]} map={wallSide} />
      <Box size={[0.25, ROOM_HEIGHT, TOTAL_DEPTH]} position={[W, ROOM_HEIGHT / 2, -TOTAL_DEPTH / 2]} map={wallSide} />

      {ROOMS.map((room, i) => {
        const c = roomCenterZ(i)
        const next = ROOMS[i + 1]
        const isLast = i === ROOMS.length - 1
        return (
          <group key={room.id}>
            <Partition
              z={c - ROOM_DEPTH / 2}
              closed={isLast}
              label={next ? `${next.label.toUpperCase()} · ${next.title.toUpperCase()}` : undefined}
            />
            {/* wainscot + crown trim */}
            <Box size={[0.08, 0.9, ROOM_DEPTH]} position={[-W + 0.16, 0.45, c]} color={DARK_WOOD} roughness={0.5} />
            <Box size={[0.08, 0.9, ROOM_DEPTH]} position={[W - 0.16, 0.45, c]} color={DARK_WOOD} roughness={0.5} />
            <Box size={[0.1, 0.18, ROOM_DEPTH]} position={[-W + 0.17, ROOM_HEIGHT - 0.3, c]} color={GOLD} metalness={0.5} roughness={0.4} />
            <Box size={[0.1, 0.18, ROOM_DEPTH]} position={[W - 0.17, ROOM_HEIGHT - 0.3, c]} color={GOLD} metalness={0.5} roughness={0.4} />
            {/* ceiling beams */}
            {[-4, 0, 4].map((dz) => (
              <Box key={dz} size={[W * 2, 0.3, 0.35]} position={[0, ROOM_HEIGHT - 0.15, c + dz]} color={DARK_WOOD} roughness={0.6} />
            ))}
            <Pillar x={-W + 0.45} z={c + ROOM_DEPTH / 2 - 0.45} />
            <Pillar x={W - 0.45} z={c + ROOM_DEPTH / 2 - 0.45} />
            <Pillar x={-W + 0.45} z={c - ROOM_DEPTH / 2 + 0.45} />
            <Pillar x={W - 0.45} z={c - ROOM_DEPTH / 2 + 0.45} />
            <Lantern position={[-2.6, ROOM_HEIGHT - 1.3, c]} />
            <Lantern position={[2.6, ROOM_HEIGHT - 1.3, c]} />
            <pointLight position={[0, ROOM_HEIGHT - 0.8, c + 1]} intensity={38} distance={18} decay={1.6} color="#ffcf91" />
            {/* red carpet runner */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, c]}>
              <planeGeometry args={[2.2, ROOM_DEPTH - 0.6]} />
              <meshStandardMaterial color="#6e1712" roughness={0.95} />
            </mesh>
            {i === 0 && (
              <>
                <Bench position={[-4.2, 0, c + 4]} rotation={Math.PI / 2} />
                <Bench position={[4.2, 0, c + 4]} rotation={Math.PI / 2} />
              </>
            )}
            {isLast && (
              <Sign
                position={[0, 2.5, c - ROOM_DEPTH / 2 + 0.14]}
                width={5.2}
                height={2.2}
                background="#2a120c"
                lines={[
                  { text: 'Lê Thánh Tông (1442 – 1497)', size: 0.3, weight: 700 },
                  { text: '“Một thước núi, một tấc sông của ta, lẽ nào lại nên vứt bỏ”', size: 0.2, weight: 500, color: '#e9d4a6' },
                  { text: 'Cảm ơn quý khách đã ghé thăm bảo tàng', size: 0.17, weight: 500, color: '#c99a4b' },
                ]}
              />
            )}
          </group>
        )
      })}
    </group>
  )
}

function GateDoors() {
  const left = useRef<THREE.Group>(null)
  const right = useRef<THREE.Group>(null)
  const open = useRef(0)
  useFrame((_, dt) => {
    const target = getUI().phase === 'checked' ? 1 : 0
    open.current = THREE.MathUtils.damp(open.current, target, 2.2, dt)
    const a = open.current * 1.45
    if (left.current) left.current.rotation.y = a
    if (right.current) right.current.rotation.y = -a
  })
  const leaf = DOOR_HALF_WIDTH - 0.05
  return (
    <group position={[0, 0, 8]}>
      <group ref={left} position={[-DOOR_HALF_WIDTH, 0, 0]}>
        <Box size={[leaf, 3.4, 0.12]} position={[leaf / 2, 1.7, 0]} color="#5b1a12" roughness={0.45} />
        {[0.6, 1.4, 2.2, 3.0].map((y) => (
          <Box key={y} size={[leaf - 0.1, 0.05, 0.16]} position={[leaf / 2, y, 0]} color={GOLD} metalness={0.6} roughness={0.35} />
        ))}
      </group>
      <group ref={right} position={[DOOR_HALF_WIDTH, 0, 0]}>
        <Box size={[leaf, 3.4, 0.12]} position={[-leaf / 2, 1.7, 0]} color="#5b1a12" roughness={0.45} />
        {[0.6, 1.4, 2.2, 3.0].map((y) => (
          <Box key={y} size={[leaf - 0.1, 0.05, 0.16]} position={[-leaf / 2, y, 0]} color={GOLD} metalness={0.6} roughness={0.35} />
        ))}
      </group>
    </group>
  )
}

function Roof({ width, depth, y, z, x = 0 }: { width: number; depth: number; y: number; z: number; x?: number }) {
  const roof = useTiled('/textures/roof.jpg', width / 2, 1)
  const slope = 0.42
  const half = depth / 2
  return (
    <group position={[x, y, z]}>
      <Box size={[width, 0.14, half / Math.cos(slope)]} position={[0, Math.tan(slope) * half * 0.5, half / 2]} rotation={[slope, 0, 0]} map={roof} />
      <Box size={[width, 0.14, half / Math.cos(slope)]} position={[0, Math.tan(slope) * half * 0.5, -half / 2]} rotation={[-slope, 0, 0]} map={roof} />
      <mesh position={[0, Math.tan(slope) * half + 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, width + 0.2, 12]} />
        <meshStandardMaterial color="#5c3a2a" roughness={0.8} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (width / 2 + 0.05), Math.tan(slope) * half + 0.35, 0]} rotation={[0, 0, s * -0.5]}>
          <coneGeometry args={[0.16, 0.8, 8]} />
          <meshStandardMaterial color="#5c3a2a" roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

export function Exterior() {
  const ground = useTiled('/textures/stone.jpg', 14, 10)
  const brick = useTiled('/textures/brick.jpg', 8, 2)
  const brickSmall = useTiled('/textures/brick.jpg', 3, 0.8)
  const stoneWall = useTiled('/textures/stone.jpg', 3, 0.6)
  const sky = useTexture('/textures/sky.jpg')
  sky.colorSpace = THREE.SRGBColorSpace

  return (
    <group>
      <mesh>
        <sphereGeometry args={[160, 48, 24]} />
        <meshBasicMaterial map={sky} side={THREE.BackSide} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 20]} receiveShadow>
        <planeGeometry args={[70, 42]} />
        <meshStandardMaterial map={ground} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[320, 320]} />
        <meshStandardMaterial color="#4f5a33" roughness={1} />
      </mesh>

      {/* Facade */}
      <group>
        <Box size={[32, 8, 0.6]} position={[-(DOOR_HALF_WIDTH + 16 - 0) + 0, 4, 0.2]} map={brick} />
        <Box size={[32, 8, 0.6]} position={[DOOR_HALF_WIDTH + 16, 4, 0.2]} map={brick} />
        <Box size={[DOOR_HALF_WIDTH * 2, 8 - 3.3, 0.6]} position={[0, 3.3 + (8 - 3.3) / 2, 0.2]} map={brick} />
        <Box size={[34, 0.5, 2]} position={[0, 8.1, 0.6]} color={DARK_WOOD} />
        <Roof width={36} depth={7} y={8.3} z={-1.5} />
        <Box size={[DOOR_HALF_WIDTH * 2 + 0.6, 0.35, 0.8]} position={[0, 3.45, 0.55]} color={LACQUER} roughness={0.35} />
        <Box size={[0.3, 3.4, 0.8]} position={[-DOOR_HALF_WIDTH - 0.1, 1.7, 0.55]} color={LACQUER} roughness={0.35} />
        <Box size={[0.3, 3.4, 0.8]} position={[DOOR_HALF_WIDTH + 0.1, 1.7, 0.55]} color={LACQUER} roughness={0.35} />
        <Sign
          position={[0, 5.7, 0.53]}
          width={13}
          height={2.2}
          pxPerUnit={180}
          lines={[
            { text: 'BẢO TÀNG', size: 0.5, weight: 700 },
            { text: 'NHỮNG CUỘC CẢI CÁCH CỦA VUA LÊ THÁNH TÔNG', size: 0.48, weight: 700 },
          ]}
        />
        {/* portico */}
        {[-5, -2.8, 2.8, 5].map((x) => (
          <Pillar key={x} x={x} z={2.4} h={4.6} r={0.26} />
        ))}
        <Box size={[11.5, 0.35, 3]} position={[0, 4.75, 1.3]} color={DARK_WOOD} />
        <Roof width={12.5} depth={3.4} y={4.95} z={1.4} />
        <Box size={[12, 0.18, 3.2]} position={[0, 0.09, 1.6]} color="#8b8178" roughness={0.9} />
        <Lantern position={[-3.9, 3.6, 2.4]} />
        <Lantern position={[3.9, 3.6, 2.4]} />
      </group>

      {/* courtyard side walls */}
      <Box size={[0.4, 2.4, 8]} position={[-14, 1.2, 4]} map={stoneWall} />
      <Box size={[0.4, 2.4, 8]} position={[14, 1.2, 4]} map={stoneWall} />

      {/* Gate (tam quan) */}
      <group>
        <Box size={[9.6, 2.4, 0.5]} position={[-(4.4 + 4.8), 1.2, 8]} map={stoneWall} />
        <Box size={[9.6, 2.4, 0.5]} position={[4.4 + 4.8, 1.2, 8]} map={stoneWall} />
        <Box size={[2.3, 3.0, 0.5]} position={[-3.15, 1.5, 8]} map={brickSmall} />
        <Box size={[2.3, 3.0, 0.5]} position={[3.15, 1.5, 8]} map={brickSmall} />
        {[-4.4, -1.95, 1.95, 4.4].map((x) => (
          <Pillar key={x} x={x} z={8} h={4.3} r={0.27} />
        ))}
        <Box size={[9.6, 0.5, 0.7]} position={[0, 4.35, 8]} color={DARK_WOOD} />
        <Roof width={11} depth={3.2} y={4.6} z={8} />
        <Box size={[5.4, 0.35, 1.2]} position={[0, 3.25, 8]} color={DARK_WOOD} />
        <Sign
          position={[0, 3.85, 8.36]}
          width={3.6}
          height={0.75}
          lines={[{ text: 'HỒNG ĐỨC MÔN', size: 0.34, weight: 700 }]}
        />
        <Sign
          position={[0, 3.85, 7.64]}
          rotation={[0, Math.PI, 0]}
          width={3.6}
          height={0.75}
          lines={[{ text: 'KÍNH CHÀO QUÝ KHÁCH', size: 0.26, weight: 700 }]}
        />
        <GateDoors />
        <Lantern position={[-3.15, 3.5, 8.6]} />
        <Lantern position={[3.15, 3.5, 8.6]} />
      </group>

      {/* Ticket booth */}
      <group position={[-8, 0, 13]}>
        <Box size={[3.6, 0.2, 3.8]} position={[0, 0.1, 0]} color="#8b8178" />
        <Box size={[0.2, 3, 3.6]} position={[-1.6, 1.5, 0]} map={brickSmall} />
        <Box size={[3.4, 3, 0.2]} position={[0, 1.5, -1.8]} map={brickSmall} />
        <Box size={[3.4, 3, 0.2]} position={[0, 1.5, 1.8]} map={brickSmall} />
        <Box size={[0.5, 1.1, 3.6]} position={[1.55, 0.55, 0]} color="#5a3420" roughness={0.5} />
        <Box size={[0.75, 0.08, 3.7]} position={[1.6, 1.12, 0]} color={DARK_WOOD} roughness={0.4} />
        <Pillar x={1.7} z={-1.8} h={3} r={0.14} />
        <Pillar x={1.7} z={1.8} h={3} r={0.14} />
        <Box size={[0.2, 0.5, 3.8]} position={[1.7, 2.85, 0]} color={DARK_WOOD} />
        <Roof width={4.6} depth={4.6} y={3.1} z={0} />
        <Sign position={[1.82, 2.6, 0]} rotation={[0, Math.PI / 2, 0]} width={2.8} height={0.55} lines={[{ text: 'QUẦY BÁN VÉ', size: 0.28, weight: 700 }]} />
        <Sign
          position={[1.81, 0.62, 0]}
          rotation={[0, Math.PI / 2, 0]}
          width={2.4}
          height={0.7}
          background="#efe2c4"
          border="#7a1f16"
          lines={[
            { text: 'Người lớn 40.000đ · Học sinh 20.000đ', size: 0.13, weight: 600, color: '#3b1410' },
            { text: 'Mở cửa 8:00 – 17:00', size: 0.11, weight: 500, color: '#3b1410' },
          ]}
        />
        <pointLight position={[0, 2.5, 0]} intensity={8} distance={6} color="#ffd59a" />
      </group>

      {/* Ticket check podium */}
      <group position={[3.4, 0, 9.1]}>
        <Box size={[0.9, 1.05, 0.6]} position={[0.55, 0.52, 0]} color="#5a3420" roughness={0.5} />
        <Sign position={[0.55, 1.4, 0.31]} width={0.95} height={0.4} lines={[{ text: 'SOÁT VÉ', size: 0.17, weight: 700 }]} />
        <Box size={[0.06, 1.1, 0.06]} position={[0.55, 1.15, 0.28]} color={DARK_WOOD} />
      </group>
    </group>
  )
}
