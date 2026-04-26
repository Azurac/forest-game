import type {HexCoord} from "./types"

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

    static getNeighbors(coord: HexCoord): HexCoord[] {
        const { col, row } = coord
        const isEvenRow = row % 2 === 0

        return isEvenRow
            ? [
                {col: col - 1, row: row - 1},
                {col: col, row: row - 1},
                {col: col - 1, row: row},
                {col: col + 1, row: row},
                {col: col - 1, row: row + 1},
                {col: col, row: row + 1},
            ]
            : [
                {col: col, row: row - 1},
                {col: col + 1, row: row - 1},
                {col: col - 1, row: row},
                {col: col + 1, row: row},
                {col: col, row: row + 1},
                {col: col + 1, row: row + 1},
            ]
    }

    static isNeighbor(a: HexCoord, b: HexCoord): boolean {
        return HexUtils.getNeighbors(a).some((n) => HexUtils.areEqual(n, b))
    }
}