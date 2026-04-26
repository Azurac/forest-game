import { MAP_CONFIG } from "../game/constants"
import { useGameStore } from "../store/gameStore"
import { HexUtils } from "../game/hexUtils"
import { HexTile } from "./HexTile"

const GRID_WIDTH = MAP_CONFIG.COLS * MAP_CONFIG.HEX_SIZE * 1.732
const GRID_HEIGHT = MAP_CONFIG.ROWS * MAP_CONFIG.HEX_SIZE * 1.5 + MAP_CONFIG.HEX_SIZE

export function HexGrid() {
    const { map, player, hoveredHex, reachableHexes, movePlayer, setHoveredHex } = useGameStore()

    return (
        <svg
            width={GRID_WIDTH}
            height={GRID_HEIGHT}
            style={{ display: "block", margin: "20px auto" }}
            onMouseLeave={() => setHoveredHex(null)}
        >
            {Array.from(map.tiles.values()).map((tile) => {
                const key = HexUtils.toKey(tile.coord)
                return (
                    <HexTile
                        key={key}
                        tile={tile}
                        isSelected={false}
                        isPlayer={HexUtils.areEqual(tile.coord, player.position)}
                        isHovered={hoveredHex !== null && HexUtils.areEqual(tile.coord, hoveredHex)}
                        isReachable={reachableHexes.has(key)}
                        onClick={() => movePlayer(tile.coord)}
                        onMouseEnter={() => setHoveredHex(tile.coord)}
                        onMouseLeave={() => setHoveredHex(null)}
                    />
                )
            })}
        </svg>
    )
}