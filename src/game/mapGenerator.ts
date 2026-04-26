import { MAP_CONFIG } from "./constants"
import { HexUtils } from "./hexUtils.ts"
import type { GameMap, HexTile, TerrainType } from "./types"

const TERRAIN_DISTRIBUTION: TerrainType[] = [
    "forest", "forest", "forest",
    "plains", "plains",
    "river",
    "mountain",
]

function randomTerrain(): TerrainType {
    const index = Math.floor(Math.random() * TERRAIN_DISTRIBUTION.length)
    return TERRAIN_DISTRIBUTION[index]
}

export class MapGenerator {
    generate(): GameMap {
        const tiles = new Map<string, HexTile>()

        for (let col = 0; col < MAP_CONFIG.COLS; col++) {
            for (let row = 0; row < MAP_CONFIG.ROWS; row++) {
                const coord = { col, row }
                const tile: HexTile = {
                    coord,
                    terrain: randomTerrain(),
                    discovered: false,
                }
                tiles.set(HexUtils.toKey(coord), tile)
            }
        }

        return {
            cols: MAP_CONFIG.COLS,
            rows: MAP_CONFIG.ROWS,
            tiles,
        }
    }
}