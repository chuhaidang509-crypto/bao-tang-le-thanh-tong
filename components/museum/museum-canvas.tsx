'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import * as THREE from 'three'
import { ROOMS } from '@/lib/museum-data'
import { getUI, setUI } from '@/lib/museum-store'
import { Exterior, Interior } from './scene/architecture'
import { CameraRig } from './scene/camera-rig'
import { Painting } from './scene/painting'
import { Guide, Person } from './scene/people'

export default function MuseumCanvas() {
  return (
    <div id="museum-canvas" className="fixed inset-0 touch-none">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ fov: 62, near: 0.1, far: 400, position: [0, 1.65, 21] }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      >
        <color attach="background" args={['#1a0f0a']} />
        <fog attach="fog" args={['#2a1a12', 30, 140]} />
        <ambientLight intensity={0.55} color="#ffe2bf" />
        <hemisphereLight args={['#ffd9a8', '#3a2418', 0.6]} />
        <directionalLight position={[-20, 25, 40]} intensity={2.2} color="#ffc98a" />
        <Suspense fallback={null}>
          <Exterior />
          <Interior />
          {ROOMS.map((room) =>
            room.exhibits.map((ex) => <Painting key={ex.id} exhibit={ex} roomIndex={room.index} />),
          )}
          <Person
            image="/people/seller1.png"
            aspect={444 / 770}
            height={1.68}
            position={[-8.5, 0.2, 12.3]}
            onClick={() => setUI({ dialog: 'seller' })}
          />
          <Person
            image="/people/seller2.png"
            aspect={491 / 772}
            height={1.66}
            position={[-8.5, 0.2, 13.8]}
            onClick={() => setUI({ dialog: 'seller' })}
          />
          <Person
            image="/people/checker.png"
            aspect={260 / 774}
            height={1.74}
            position={[3.1, 0, 9.0]}
            onClick={() => setUI({ dialog: 'checker' })}
          />
          <Guide onClick={() => setUI({ chatOpen: true, speech: getUI().speech })} />
        </Suspense>
        <CameraRig />
      </Canvas>
    </div>
  )
}
