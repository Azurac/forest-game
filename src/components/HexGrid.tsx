import { MAP_CONFIG } from "../game/constants"
import { useGameStore } from "../store/gameStore"
import { HexUtils } from "../game/hexUtils"
import { HexTile } from "./HexTile"

const GRID_WIDTH = MAP_CONFIG.COLS * MAP_CONFIG.HEX_SIZE * 1.732
const GRID_HEIGHT = MAP_CONFIG.ROWS * MAP_CONFIG.HEX_SIZE * 1.5 + MAP_CONFIG.HEX_SIZE

export function HexGrid() {
    const { map, selectedHex, selectHex } = useGameStore()

    return (
        <svg
            width={GRID_WIDTH}
            height={GRID_HEIGHT}
            style={{ display: "block", margin: "20px auto" }}
        >
            {Array.from(map.tiles.values()).map((tile) => (
                <HexTile
                    key={HexUtils.toKey(tile.coord)}
                    tile={tile}
                    isSelected={
                        selectedHex !== null &&
                        HexUtils.areEqual(tile.coord, selectedHex)
                    }
                    onClick={() => selectHex(tile.coord)}
                />
            ))}
        </svg>
    )
}