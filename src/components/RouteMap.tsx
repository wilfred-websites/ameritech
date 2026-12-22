import { BALTIMORE, PORTS, type PortId } from '../data/ports'
import type { Messages } from '../i18n/messages'

type RouteMapProps = {
  copy: Messages
  portId: PortId
  onPortChange: (id: PortId) => void
}

const ROUTE_CONTROLS: Record<PortId, [number, number, number, number]> = {
  lagos: [190.1, 189.8, 473.2, 389.4],
  cotonou: [188.9, 191.3, 472.0, 390.6],
  lome: [188.8, 195.1, 469.4, 391.1],
  tema: [188.1, 198.2, 466.1, 396.4],
  abidjan: [186.1, 206.5, 458.7, 401.2],
  monrovia: [188.1, 222.0, 449.8, 394.4],
  freetown: [192.5, 225.1, 452.9, 375.1],
  conakry: [194.4, 224.0, 455.3, 366.1],
  banjul: [205.5, 224.0, 462.0, 328.6],
  dakar: [208.4, 222.8, 464.0, 316.9],
}

function routePath(portId: PortId): string {
  const selected = PORTS.find((port) => port.id === portId) ?? PORTS[3]
  const [c1x, c1y, c2x, c2y] = ROUTE_CONTROLS[selected.id]
  return `M${BALTIMORE.mapX} ${BALTIMORE.mapY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${selected.mapX} ${selected.mapY}`
}

const GRID_X = [104, 192, 279, 366, 454, 541, 629, 716]
const GRID_Y = [60, 148, 236, 323]

const USA_PATH =
  'M0 0 L8 0 L9 1 L10 0 L131 0 L131 18 L130 17 L128 20 L127 19 L123 22 L117 23 L115 25 L109 26 L107 28 L103 29 L98 41 L101 43 L102 45 L100 46 L101 47 L99 46 L96 48 L92 48 L88 50 L87 49 L71 55 L69 57 L68 61 L69 63 L60 69 L59 71 L60 72 L58 73 L59 74 L58 77 L53 85 L54 89 L53 90 L56 96 L54 101 L46 108 L39 110 L27 117 L5 139 L4 144 L6 148 L5 149 L6 155 L8 157 L9 162 L16 175 L15 176 L16 179 L14 183 L15 184 L12 190 L9 188 L8 189 L0 179 L0 10 L1 9 L0 8 L0 1 Z'

const EUROPE_PATH =
  'M704 0 L793 0 L794 1 L795 0 L803 0 L803 7 L802 8 L803 10 L803 24 L798 26 L790 26 L789 27 L787 26 L781 28 L779 27 L774 29 L770 28 L766 30 L764 29 L759 31 L745 32 L743 34 L744 41 L743 45 L733 49 L721 56 L718 59 L717 62 L718 64 L716 68 L717 70 L713 76 L698 90 L697 89 L693 91 L691 90 L687 92 L685 91 L681 93 L680 92 L676 94 L674 93 L670 95 L661 90 L657 89 L655 90 L651 88 L649 89 L645 87 L643 88 L637 84 L638 83 L633 69 L639 53 L638 49 L639 48 L637 45 L638 44 L635 37 L637 33 L641 32 L646 28 L653 28 L658 30 L660 29 L667 30 L686 29 L691 31 L703 30 L704 29 L702 21 L703 19 L700 7 L702 6 L701 5 L704 1 Z'

const AFRICA_PATH =
  'M797 84 L803 85 L803 393 L802 395 L801 396 L802 389 L801 388 L800 389 L801 383 L794 373 L789 370 L769 373 L766 370 L766 368 L764 367 L765 365 L761 363 L755 355 L752 354 L743 353 L727 356 L721 360 L720 359 L716 360 L708 365 L691 366 L692 365 L688 363 L680 363 L675 364 L669 368 L667 367 L664 369 L663 368 L660 370 L655 371 L654 370 L650 372 L643 368 L640 364 L635 363 L621 354 L602 337 L599 333 L600 331 L595 324 L573 300 L573 296 L570 291 L566 288 L565 284 L567 276 L575 263 L576 256 L574 251 L575 245 L573 241 L574 240 L568 229 L569 228 L568 224 L570 222 L572 213 L576 206 L575 205 L577 204 L577 202 L586 192 L587 189 L589 188 L599 173 L636 140 L637 137 L658 112 L663 101 L666 98 L665 97 L707 102 L738 89 L741 88 L742 89 L746 87 L759 88 L763 86 L776 87 L780 85 L787 85 L788 86 L796 85 Z'

export function RouteMap({ copy, portId, onPortChange }: RouteMapProps) {
  const path = routePath(portId)

  return (
    <svg
      className="route-map"
      viewBox="0 0 804 411"
      role="img"
      aria-label={copy.mapLabel}
    >
      <rect width="804" height="411" fill="#0a2034" />
      <g className="map-grid" aria-hidden="true">
        {GRID_Y.map((y) => (
          <line key={`h${y}`} x1="0" x2="804" y1={y} y2={y} />
        ))}
        {GRID_X.map((x) => (
          <line key={`v${x}`} y1="0" y2="411" x1={x} x2={x} />
        ))}
      </g>
      <path className="map-land" d={USA_PATH} />
      <path className="map-land" d={EUROPE_PATH} />
      <path className="map-land" d={AFRICA_PATH} />
      <path className="route-arc" d={path} />
      <g key={portId} className="ship">
        <circle
          className="ship-halo"
          r="9"
          style={{ offsetPath: `path("${path}")` }}
        />
        <circle
          className="ship-dot"
          r="4.5"
          style={{ offsetPath: `path("${path}")` }}
        />
      </g>
      <circle cx={BALTIMORE.mapX} cy={BALTIMORE.mapY} r="5.4" fill="#f4f7fb" />
      <text x={BALTIMORE.mapX + 10} y={BALTIMORE.mapY + 3} className="map-label">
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
                r="8"
                className="map-port-ring"
              />
            ) : null}
            <circle
              cx={port.mapX}
              cy={port.mapY}
              r="7"
              className="map-port-hit"
              aria-hidden="true"
              onClick={() => onPortChange(port.id)}
            />
            <circle
              cx={port.mapX}
              cy={port.mapY}
              r={active ? 4.6 : 4}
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
