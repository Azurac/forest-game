export interface HexCoord {
    readonly col: number
    readonly row: number
}

export type TerrainType = "forest" | "plains" | "river" | "mountain"

export interface HexTile {
    readonly coord: HexCoord
    readonly terrain: TerrainType
    discovered: boolean
}

export interface GameMap {
    readonly cols: number
    readonly rows: number
    readonly tiles: ReadonlyMap<string, HexTile>
}

export interface Player {
    readonly id: string
    position: HexCoord
}

export interface GameState {
    map: GameMap
    player: Player
}