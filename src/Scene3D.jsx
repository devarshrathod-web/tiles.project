"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { Suspense, useState } from "react"
import RoomModel from "./RoomModel"

function LoaderOverlay() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-10">
      <span className="text-gray-700 text-sm">Loading 3D environment...</span>
    </div>
  )
}

export default function Scene3D({ selectedTile, selectedRoom }) {
  const [loading, setLoading] = useState(true)

  console.log("Scene3D Render:", { selectedTile, selectedRoom })

  if (!selectedTile?.textureUrl || !selectedRoom?.id) {
    return (
      <div className="flex items-center justify-center h-full text-red-500">
        Error: Missing tile or room data.
      </div>
    )
  }

  return (
    <div className="w-full h-full relative">
      {loading && <LoaderOverlay />}
      <Canvas
        shadows
        camera={{ position: [5, 3, 5], fov: 60 }}
        onCreated={() => setLoading(false)}
      >
        <Suspense fallback={null}>
          {/* Lights */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-10, 10, -10]} intensity={0.3} />

          {/* 3D Environment */}
          <Environment preset="apartment" />

          {/* Room Model */}
          <RoomModel
            roomType={selectedRoom.id}
            tileTexture={selectedTile.textureUrl}
          />

          {/* Camera Controls */}
          <OrbitControls
            enablePan
            enableZoom
            enableRotate
            minDistance={3}
            maxDistance={15}
            maxPolarAngle={Math.PI / 2.2}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
