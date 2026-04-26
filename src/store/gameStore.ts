import { create } from "zustand"
import { MapGenerator } from "../game/mapGenerator"
import { HexUtils } from "../game/hexUtils"
import type { GameMap, HexCoord, Player } from "../game/types"

const VISIBILITY_RADIUS = 2

interface GameStoreState {
    map: GameMap
    player: Player
    selectedHex: HexCoord | null
    selectHex: (coord: HexCoord | null) => void
    movePlayer: (coord: HexCoord) => void
}

function revealAround(map: GameMap, center: HexCoord, radius: number): void {
    const queue: HexCoord[] = [center]
    const visited = new Set<string>([HexUtils.toKey(center)])

    for (let depth = 0; depth < radius; depth++) {
        const next: HexCoord[] = []
        for (const coord of queue) {
            for (const neighbor of HexUtils.getNeighbors(coord)) {
                const key = HexUtils.toKey(neighbor)
                if (!visited.has(key)) {
                    visited.add(key)
                    const tile = map.tiles.get(key)
                    if (tile) {
                        tile.discovered = true
                        next.push(neighbor)
                    }
                }
            }
        }
        queue.push(...next)
    }

    const startTile = map.tiles.get(HexUtils.toKey(center))
    if (startTile) startTile.discovered = true
}

const START_POSITION: HexCoord = { col: 7, row: 5 }
const initialMap = new MapGenerator().generate()
revealAround(initialMap, START_POSITION, VISIBILITY_RADIUS)

export const useGameStore = create<GameStoreState>((set) => ({
    map: initialMap,
    player: { id: "player1", position: START_POSITION },
    selectedHex: null,

    selectHex: (coord) => set({ selectedHex: coord }),

    movePlayer: (coord) =>
        set((state) => {
            if (!HexUtils.isNeighbor(state.player.position, coord)) return state

            const newMap = { ...state.map }
            revealAround(newMap, coord, VISIBILITY_RADIUS)

            return {
                map: newMap,
                player: { ...state.player, position: coord },
                selectedHex: coord,
            }
        }),
}))