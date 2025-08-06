"use client"

export default function TileSelector({ tiles, selectedTile, onTileSelect }) {
  if (!tiles || tiles.length === 0) {
    return <p className="text-gray-500 text-sm">No tiles available.</p>
  }

  return (
<div className="row g-2">
  {tiles.map((tile) => (
    <div
      key={tile.id}
      className={`col-6 tile-card ${selectedTile.id === tile.id ? 'active' : ''}`}
      onClick={() => onTileSelect(tile)}
    >
      <img src={tile.image} alt={tile.name} />
      <p className="text-center mb-0 p-1 small">{tile.name}</p>
    </div>
  ))}
</div>

  )
}
