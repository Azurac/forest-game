import type { HexCoord } from "./types"

export class HexUtils {
    static toKey(coord: HexCoord): string {
        return `${coord.col},${coord.row}`
    }

    static fromKey(key: string): HexCoord {
        const [col, row] = key.split(",").map(Number)
        return { col, row }
    }

    static areEqual(a: HexCoord, b: HexCoord): boolean {
        return a.col === b.col && a.row === b.row
    }
}