'use client'

import { Billboard, useTexture } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { nav } from '@/lib/museum-store'

type PersonProps = {
  image: string
  aspect: number
  height: number
  position: [number, number, number]
  onClick?: () => void
}

function PersonSprite({ image, aspect, height, onClick }: Omit<PersonProps, 'position'>) {
  const tex = useTexture(image)
  tex.colorSpace = THREE.SRGBColorSpace
  const w = height * aspect
  return (
    <>
      <Billboard lockX lockZ position={[0, height / 2, 0]}>
        <mesh
          onClick={(e) => {
            e.stopPropagation()
            onClick?.()
          }}
          onPointerOver={() => onClick && (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = 'auto')}
        >
          <planeGeometry args={[w, height]} />
          <meshStandardMaterial map={tex} transparent alphaTest={0.35} roughness={1} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.18} />
        </mesh>
      </Billboard>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[w * 0.4, 24]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.28} depthWrite={false} />
      </mesh>
    </>
  )
}

export function Person(props: PersonProps) {
  return (
    <group position={props.position}>
      <PersonSprite {...props} />
    </group>
  )
}

export function Guide({ onClick }: { onClick: () => void }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    const g = nav.guide
    const t = nav.guideTarget
    const dx = t.x - g.x
    const dz = t.z - g.z
    const d = Math.hypot(dx, dz)
    const step = Math.min(d, 3.6 * dt)
    if (d > 0.001) {
      // walk along the center line when crossing rooms
      if (Math.abs(dz) > 0.5 && Math.abs(g.x) > 0.25) {
        g.x += -Math.sign(g.x) * Math.min(Math.abs(g.x), 3.6 * dt)
      } else {
        g.x += (dx / d) * step
        g.z += (dz / d) * step
      }
    }
    if (ref.current) {
      ref.current.position.set(g.x, 0, g.z)
      ref.current.position.y = d > 0.05 ? Math.abs(Math.sin(performance.now() / 160)) * 0.04 : 0
    }
  })
  return (
    <group ref={ref}>
      <PersonSprite image="/people/guide.png" aspect={323 / 743} height={1.72} onClick={onClick} />
    </group>
  )
}
