"use client"

import { useTexture } from "@react-three/drei"
import { useEffect, useMemo } from "react"
import * as THREE from "three"

export default function RoomModel({ roomType, tileTexture }) {
  console.log("RoomModel Render:", { roomType, tileTexture })

  // Use fallback texture if tileTexture is missing
  const safeTextureUrl = tileTexture || "/placeholder.svg"
  const texture = useTexture(safeTextureUrl)
  

  // Configure texture tiling
  useEffect(() => {
    if (texture) {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping
      texture.repeat.set(4, 4) // Adjust tiling frequency
    }
  }, [texture])

  // Memoize selected room component
  const Room = useMemo(() => {
    switch (roomType) {
      case "living": return <LivingRoom texture={texture} />
      case "bedroom": return <Bedroom texture={texture} />
      case "bathroom": return <Bathroom texture={texture} />
      case "kitchen": return <Kitchen texture={texture} />
      default: return <LivingRoom texture={texture} />
    }
  }, [roomType, texture])

  return <group>{Room}</group>
}

function LivingRoom({ texture }) {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial map={texture} />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 2.5, -5]} receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      <mesh position={[-5, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial map={texture} />
      </mesh>
    </group>
  )
}

function Bedroom({ texture }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 10]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      <mesh position={[0, 2.5, -5]} receiveShadow>
        <planeGeometry args={[8, 5]} />
        <meshStandardMaterial map={texture} />
      </mesh>
    </group>
  )
}

function Bathroom({ texture }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 8]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      <mesh position={[0, 2.5, -4]} receiveShadow>
        <planeGeometry args={[6, 5]} />
        <meshStandardMaterial map={texture} />
      </mesh>
    </group>
  )
}

function Kitchen({ texture }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      <mesh position={[0, 2.5, -4]} receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial map={texture} />
      </mesh>
    </group>
  )
}

