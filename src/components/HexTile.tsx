import { MAP_CONFIG } from "../game/constants"
import type { HexTile as HexTileType } from "../game/types"

const TERRAIN_COLORS: Record<string, string> = {
    forest: "#2d5a27",
    plains: "#8b9e5a",
    river: "#2a6b8a",
    mountain: "#6b6b6b",
}

interface HexTileProps {
    tile: HexTileType
    isSelected: boolean
    isPlayer: boolean
    onClick: () => void
}

function hexPoints(cx: number, cy: number, size: number): string {
    return Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI / 180) * (60 * i - 30)
        return `${cx + size * Math.cos(angle)},${cy + size * Math.sin(angle)}`
    }).join(" ")
}

interface HexTileProps {
    tile: HexTileType
    isSelected: boolean
    isPlayer: boolean
    isHovered: boolean
    isReachable: boolean
    onClick: () => void
    onMouseEnter: () => void
    onMouseLeave: () => void
}

export function HexTile({
                            tile, isPlayer, isHovered, isReachable, onClick, onMouseEnter, onMouseLeave
                        }: HexTileProps) {
    const { col, row } = tile.coord
    const size = MAP_CONFIG.HEX_SIZE
    const cx = col * size * 1.732 + (row % 2) * size * 0.866
    const cy = row * size * 1.5

    if (!tile.discovered) {
        return (
            <polygon
                points={hexPoints(cx, cy, size - 2)}
                fill="#0a0a0f"
                stroke="#111"
                strokeWidth={1}
            />
        )
    }

    const strokeColor = isHovered ? "#fff" : isReachable ? "#4a9" : "#111"
    const strokeWidth = isHovered || isReachable ? 2 : 1
    const fillOpacity = isReachable && !isPlayer ? 0.85 : 1

    return (
        <g
            onClick={onClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            style={{ cursor: isReachable ? "pointer" : "default" }}
        >
            <polygon
                points={hexPoints(cx, cy, size - 2)}
                fill={TERRAIN_COLORS[tile.terrain]}
                fillOpacity={fillOpacity}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
            />
            {isPlayer && (
                <circle cx={cx} cy={cy} r={size * 0.3} fill="#f0c040" stroke="#000" strokeWidth={1} />
            )}
        </g>
    )
}