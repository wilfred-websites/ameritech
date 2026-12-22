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
      viewBox="0 0 820 380"
      role="img"
      aria-label={copy.mapLabel}
    >
      <rect width="820" height="380" fill="#0a2034" />
      <g className="map-grid" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1="0" x2="820" y1={42 * (i + 1)} y2={42 * (i + 1)} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} y1="0" y2="380" x1={63 * (i + 1)} x2={63 * (i + 1)} />
        ))}
      </g>
      <path
        className="map-land"
        d="M86 34c24-6 52 2 64 18 6 10-2 20-10 30-6 8 6 16 2 30-4 14-16 22-12 38 4 12 10 20 4 34-10 4-24 0-34-8-8-12 4-22-2-38-8-18-20-26-16-44 2-14-12-22-6-38 2-8 4-16 10-22Z"
      />
      <path
        className="map-land"
        d="M116 188c14 6 18 22 12 38-4 12 2 24-6 36-10-6-14-20-10-34 4-14-2-26 4-40Z"
      />
      <path
        className="map-land"
        d="M552 32c28-8 62-2 82 14 6 6-2 16-14 18-20 4-36-2-52 8-12 6-24 0-28-10-2-10 4-24 12-30Z"
      />
      <path
        className="map-land"
        d="M534 128C526 156 534 182 548 206C562 230 586 246 620 256C662 268 714 270 762 260C788 254 806 248 820 244L820 78C780 62 720 58 670 70C630 80 590 78 552 96C540 104 534 114 534 128Z"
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
