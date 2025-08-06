"use client"

import { useState, useEffect } from "react"
import TileSelector from "./TileSelector"
import RoomSelector from "./RoomSelector"
import Scene3D from "./Scene3D"

const ROOM_TYPES = [
  { id: "living", name: "Living Room", icon: "🛋️" },
  { id: "bedroom", name: "Bedroom", icon: "🛏️" },
  { id: "bathroom", name: "Bathroom", icon: "🚿" },
  { id: "kitchen", name: "Kitchen", icon: "🍳" },
]

export default function App() {
  const [tiles, setTiles] = useState([]) // Tiles from API
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedTile, setSelectedTile] = useState(null)
  const [selectedRoom, setSelectedRoom] = useState(ROOM_TYPES[0])

  // Fetch tile data
  useEffect(() => {
    async function fetchTiles() {
      try {
        const response = await fetch("http://localhost:3000/tiles")
        if (!response.ok) throw new Error("Failed to fetch tiles")
        const data = await response.json()
        setTiles(data)
        setSelectedTile(data[0]) // Default tile
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchTiles()
  }, [])

  console.log("App Render:", { selectedTile, selectedRoom, tiles })

  if (loading) {
    return <div className="p-6 text-gray-700">Loading tiles...</div>
  }

  if (error) {
    return <div className="p-6 text-red-500">Error: {error}</div>
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">3D Interior Tile Visualizer</h1>
        <p className="text-gray-600 text-sm mt-1">
          Professional tile visualization for interior designers
        </p>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Left Panel */}
        <div className="w-80 bg-white shadow-sm border-r flex flex-col">
          {/* Room Selector */}
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Room Environment</h2>
            <RoomSelector
              rooms={ROOM_TYPES}
              selectedRoom={selectedRoom}
              onRoomSelect={setSelectedRoom}
            />
          </div>

          {/* Tile Selector */}
          <div className="flex-1 p-4 overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Tile Selection</h2>
            <TileSelector
              tiles={tiles}
              selectedTile={selectedTile}
              onTileSelect={setSelectedTile}
            />
          </div>

          {/* Selected Tile Info */}
          {selectedTile && (
            <div className="p-4 border-t bg-gray-50">
              <h3 className="font-medium text-gray-900 mb-2">Current Selection</h3>
              <div className="flex items-center space-x-3">
                <img
                  src={selectedTile.image || "/placeholder.png"}
                  alt={selectedTile.name}
                  className="w-12 h-12 rounded object-cover border"
                  onError={(e) => (e.target.src = "/fallback.png")}
                />
                <div>
                  <p className="font-medium text-sm">{selectedTile.name}</p>
                  <p className="text-xs text-gray-500">Applied to {selectedRoom.name}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - 3D View */}
        <div className="flex-1 relative">
          {selectedTile && (
            <Scene3D selectedTile={selectedTile} selectedRoom={selectedRoom} />
          )}
        </div>
      </div>
    </div>
  )
}
