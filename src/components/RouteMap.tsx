import { BALTIMORE, PORTS, type PortId } from '../data/ports'
import type { Messages } from '../i18n/messages'

type RouteMapProps = {
  copy: Messages
  portId: PortId
  onPortChange: (id: PortId) => void
}

export function RouteMap({ copy, portId, onPortChange }: RouteMapProps) {
  const selected = PORTS.find((port) => port.id === portId) ?? PORTS[3]
  const midX = (BALTIMORE.mapX + selected.mapX) / 2
  const midY = Math.min(BALTIMORE.mapY, selected.mapY) - 48

  return (
    <svg
      className="route-map"
      viewBox="0 0 560 320"
      role="img"
      aria-label={copy.mapLabel}
    >
      <rect width="560" height="320" rx="18" fill="#10263a" />
      <g opacity="0.18" stroke="#d7e4ef" strokeWidth="0.6">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1="0" x2="560" y1={40 * (i + 1)} y2={40 * (i + 1)} />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`v${i}`} y1="0" y2="320" x1={56 * (i + 1)} x2={56 * (i + 1)} />
        ))}
      </g>
      <path
        d="M42 46c18-8 46-10 62 2 10 8 8 22 2 34-8 16-4 28 6 40 8 10 6 24-4 34-12 12-10 28 2 40 8 8 6 22-6 30-16 10-18 24-8 36H42c-8-18 2-34-2-50-6-22-22-30-18-52 3-16 16-24 14-40-2-18-16-28-12-46 2-12 10-22 18-28Z"
        fill="#1b3d58"
      />
      <path
        d="M318 78c22-16 58-18 86-4 24 12 40 34 38 58-2 18-16 28-14 46 3 22 24 30 20 52-3 18-20 30-18 50 2 16 12 28 6 40H318c-10-20 2-36 0-54-4-22-22-32-18-54 3-16 16-26 14-42-2-18-16-28-10-46 4-14 8-22 14-46Z"
        fill="#1b3d58"
      />
      <path
        d={`M${BALTIMORE.mapX} ${BALTIMORE.mapY} Q ${midX} ${midY} ${selected.mapX} ${selected.mapY}`}
        fill="none"
        stroke="#e0a21a"
        strokeWidth="2.4"
        strokeDasharray="6 6"
      />
      <circle cx={BALTIMORE.mapX} cy={BALTIMORE.mapY} r="6" fill="#f4f7fb" />
      <text x={BALTIMORE.mapX + 12} y={BALTIMORE.mapY + 4} className="map-label">
        {copy.baltimoreMap}
      </text>
      {PORTS.map((port) => {
        const active = port.id === portId
        return (
          <g key={port.id}>
            <circle
              cx={port.mapX}
              cy={port.mapY}
              r={active ? 7 : 5}
              fill={active ? '#e0a21a' : '#8aa0b5'}
              className="map-port"
              role="button"
              tabIndex={0}
              aria-pressed={active}
              aria-label={copy.ports[port.id]}
              onClick={() => onPortChange(port.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onPortChange(port.id)
                }
              }}
            />
            {active ? (
              <text
                x={port.mapX - 8}
                y={port.mapY + 18}
                textAnchor="end"
                className="map-label is-active"
              >
                {copy.ports[port.id].split(',')[0]}
              </text>
            ) : null}
          </g>
        )
      })}
    </svg>
  )
}
