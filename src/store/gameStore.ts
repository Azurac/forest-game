import { create } from "zustand"
import { MapGenerator } from "../game/mapGenerator"
import type { GameMap, HexCoord } from "../game/types"

interface GameState {
    map: GameMap
    selectedHex: HexCoord | null
    selectHex: (coord: HexCoord | null) => void
}

const mapGenerator = new MapGenerator()

export const useGameStore = create<GameState>((set) => ({
    map: mapGenerator.generate(),
    selectedHex: null,
    selectHex: (coord) => set({ selectedHex: coord }),
}))