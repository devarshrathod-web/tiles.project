"use client"

export default function RoomSelector({ rooms, selectedRoom, onRoomSelect }) {
  if (!rooms || rooms.length === 0) {
    return <p className="text-gray-500 text-sm">No rooms available.</p>
  }

  return (
 <div className="row g-2">
  {rooms.map((room) => (
    <button
      key={room.id}
      className={`col-6 btn room-btn ${selectedRoom.id === room.id ? 'active' : ''}`}
      onClick={() => onRoomSelect(room)}
    >
      <span className="d-block fs-4">{room.icon}</span>
      <span className="small">{room.name}</span>
    </button>
  ))}
</div>

  )
}

