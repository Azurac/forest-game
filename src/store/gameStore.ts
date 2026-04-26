import { create } from "zustand"
import { MapGenerator } from "../game/mapGenerator"
import { HexUtils } from "../game/hexUtils"
import type { GameMap, HexCoord, Player } from "../game/types"

const VISIBILITY_RADIUS = 2
const MOVE_RANGE = 5

interface GameStoreState {
    map: GameMap
    player: Player
    hoveredHex: HexCoord | null
    reachableHexes: Set<string>
    setHoveredHex: (coord: HexCoord | null) => void
    movePlayer: (coord: HexCoord) => void
}

function computeReachable(map: GameMap, center: HexCoord, range: number): Set<string> {
    return HexUtils.getReachable(center, range, map.tiles)
}

function revealAround(map: GameMap, center: HexCoord, radius: number): GameMap {
    const newTiles = new Map(map.tiles)
    const queue: HexCoord[] = [center]
    const visited = new Set<string>([HexUtils.toKey(center)])

    const reveal = (coord: HexCoord) => {
        const key = HexUtils.toKey(coord)
        const tile = newTiles.get(key)
        if (tile && !tile.discovered) {
            newTiles.set(key, { ...tile, discovered: true })
        }
    }

    reveal(center)

    for (let depth = 0; depth < radius; depth++) {
        const next: HexCoord[] = []
        for (const coord of queue) {
            for (const neighbor of HexUtils.getNeighbors(coord)) {
                const key = HexUtils.toKey(neighbor)
                if (!visited.has(key)) {
                    visited.add(key)
                    reveal(neighbor)
                    next.push(neighbor)
                }
            }
        }
        queue.push(...next)
    }

    return { ...map, tiles: newTiles }
}

const START_POSITION: HexCoord = { col: 7, row: 5 }
const initialMap = revealAround(new MapGenerator().generate(), START_POSITION, VISIBILITY_RADIUS)

export const useGameStore = create<GameStoreState>((set) => ({
    map: initialMap,
    player: { id: "player1", position: START_POSITION },
    hoveredHex: null,
    reachableHexes: computeReachable(initialMap, START_POSITION, MOVE_RANGE),

    setHoveredHex: (coord) => set({ hoveredHex: coord }),

    movePlayer: (coord) =>
        set((state) => {
            if (!state.reachableHexes.has(HexUtils.toKey(coord))) return state

            const path = HexUtils.findPath(state.player.position, coord, state.map.tiles)

            const newMap = path.reduce(
                (map, pathCoord) => revealAround(map, pathCoord, VISIBILITY_RADIUS),
                state.map
            )

            return {
                map: newMap,
                player: { ...state.player, position: coord },
                reachableHexes: computeReachable(newMap, coord, MOVE_RANGE),
            }
        }),
}))