import type {HexCoord, HexTile} from "./types"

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

    static getReachable(
        coord: HexCoord,
        range: number,
        tiles: ReadonlyMap<string, HexTile>
    ): Set<string> {
        const reachable = new Set<string>()
        const queue: Array<{ coord: HexCoord; steps: number }> = [
            { coord, steps: 0 }
        ]
        const visited = new Set<string>([HexUtils.toKey(coord)])

        while (queue.length > 0) {
            const current = queue.shift()!
            if (current.steps >= range) continue

            for (const neighbor of HexUtils.getNeighbors(current.coord)) {
                const key = HexUtils.toKey(neighbor)
                if (!visited.has(key) && tiles.has(key)) {
                    visited.add(key)
                    reachable.add(key)
                    queue.push({ coord: neighbor, steps: current.steps + 1 })
                }
            }
        }

        return reachable
    }

    static findPath(
        from: HexCoord,
        to: HexCoord,
        tiles: ReadonlyMap<string, HexTile>
    ): HexCoord[] {
        const queue: Array<{ coord: HexCoord; path: HexCoord[] }> = [
            { coord: from, path: [from] }
        ]
        const visited = new Set<string>([HexUtils.toKey(from)])

        while (queue.length > 0) {
            const current = queue.shift()!

            if (HexUtils.areEqual(current.coord, to)) {
                return current.path
            }

            for (const neighbor of HexUtils.getNeighbors(current.coord)) {
                const key = HexUtils.toKey(neighbor)
                if (!visited.has(key) && tiles.has(key)) {
                    visited.add(key)
                    queue.push({
                        coord: neighbor,
                        path: [...current.path, neighbor],
                    })
                }
            }
        }

        return []
    }
}