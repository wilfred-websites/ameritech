import { BALTIMORE, PORTS, type PortId } from '../data/ports'
import type { Messages } from '../i18n/messages'

type RouteMapProps = {
  copy: Messages
  portId: PortId
  onPortChange: (id: PortId) => void
}

function routePath(portId: PortId): string {
  const selected = PORTS.find((port) => port.id === portId) ?? PORTS[3]
  const midX = (BALTIMORE.mapX + selected.mapX) / 2 + 10
  const midY = Math.max(BALTIMORE.mapY, selected.mapY) + 52
  return `M${BALTIMORE.mapX} ${BALTIMORE.mapY} Q ${midX} ${midY} ${selected.mapX} ${selected.mapY}`
}

export function RouteMap({ copy, portId, onPortChange }: RouteMapProps) {
  const path = routePath(portId)

  return (
    <svg
      className="route-map"
      viewBox="0 0 760 340"
      role="img"
      aria-label={copy.mapLabel}
    >
      <rect width="760" height="340" fill="#0a2034" />
      <g className="map-grid" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="0" x2="760" y1={42 * (i + 1)} y2={42 * (i + 1)} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} y1="0" y2="340" x1={58 * (i + 1)} x2={58 * (i + 1)} />
        ))}
      </g>
      <path
        className="map-land"
        d="M48 28c18-12 52-14 78-4 12 6 16 16 10 26-6 10 8 18 2 34-6 16-16 24-12 40 4 14 14 24 8 40-6 12-18 18-30 16-10-14 6-26-2-42-8-18-22-28-18-48 3-16-12-26-8-44 2-8-8-14-16-16-8-2-12-2-12-2Z"
      />
      <path
        className="map-land"
        d="M112 176c16 8 24 26 18 44-4 14 6 28-4 46-14-6-22-22-18-38 4-16-6-32 4-52Z"
      />
      <path
        className="map-land map-land-europe"
        d="M498 26c32-10 70-4 92 14 8 6 0 18-14 20-22 4-40-2-58 8-14 8-28 2-32-10-4-12 2-26 12-32Z"
      />
      <path
        className="map-land"
        d="M528 148C516 176 524 204 546 226C570 250 610 260 656 256C700 252 734 244 760 238L760 86C720 68 668 64 624 78C586 90 552 112 528 148Z"
      />
      <path className="route-arc" d={path} />
      <g key={portId} className="ship">
        <circle
          className="ship-halo"
          r="11"
          style={{ offsetPath: `path("${path}")` }}
        />
        <circle
          className="ship-dot"
          r="5.5"
          style={{ offsetPath: `path("${path}")` }}
        />
      </g>
      <circle cx={BALTIMORE.mapX} cy={BALTIMORE.mapY} r="5.5" fill="#f4f7fb" />
      <text x={BALTIMORE.mapX + 12} y={BALTIMORE.mapY - 10} className="map-label">
        {copy.baltimoreMap.toUpperCase()}
      </text>
      {PORTS.map((port) => {
        const active = port.id === portId
        const label = copy.ports[port.id].split(',')[0]
        return (
          <g key={port.id}>
            {active ? (
              <circle
                cx={port.mapX}
                cy={port.mapY}
                r="11"
                className="map-port-ring"
              />
            ) : null}
            <circle
              cx={port.mapX}
              cy={port.mapY}
              r="12"
              className="map-port-hit"
              aria-hidden="true"
              onClick={() => onPortChange(port.id)}
            />
            <circle
              cx={port.mapX}
              cy={port.mapY}
              r={active ? 8 : 6.5}
              className={active ? 'map-port is-active' : 'map-port'}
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
            <text
              x={port.mapX + port.labelDx}
              y={port.mapY + port.labelDy}
              textAnchor={port.labelAnchor}
              className={active ? 'map-port-label is-active' : 'map-port-label'}
            >
              {label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
