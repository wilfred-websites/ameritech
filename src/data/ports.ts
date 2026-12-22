export type PortId =
  | 'lagos'
  | 'cotonou'
  | 'lome'
  | 'tema'
  | 'abidjan'
  | 'monrovia'
  | 'freetown'
  | 'conakry'
  | 'banjul'
  | 'dakar'

export type Port = {
  id: PortId
  lat: number
  lon: number
  /** Schematic map position, not a navigational chart. */
  mapX: number
  mapY: number
  labelDx: number
  labelDy: number
  labelAnchor: 'start' | 'middle' | 'end'
}

export const BALTIMORE = {
  lat: 39.2667,
  lon: -76.5794,
  mapX: 48,
  mapY: 67,
}

export const PORTS: Port[] = [
  { id: 'lagos', lat: 6.4474, lon: 3.3903, mapX: 747, mapY: 353, labelDx: 5, labelDy: -7, labelAnchor: 'start' },
  { id: 'cotonou', lat: 6.351, lon: 2.433, mapX: 739, mapY: 354, labelDx: 11, labelDy: 12, labelAnchor: 'start' },
  { id: 'lome', lat: 6.137, lon: 1.29, mapX: 727, mapY: 357, labelDx: 5, labelDy: 18, labelAnchor: 'middle' },
  { id: 'tema', lat: 5.633, lon: -0.016, mapX: 716, mapY: 361, labelDx: 0, labelDy: -9, labelAnchor: 'middle' },
  { id: 'abidjan', lat: 5.294, lon: -4.012, mapX: 681, mapY: 364, labelDx: -6, labelDy: 20, labelAnchor: 'middle' },
  { id: 'monrovia', lat: 6.348, lon: -10.798, mapX: 622, mapY: 355, labelDx: -9, labelDy: 14, labelAnchor: 'end' },
  { id: 'freetown', lat: 8.49, lon: -13.234, mapX: 600, mapY: 336, labelDx: -12, labelDy: 10, labelAnchor: 'end' },
  { id: 'conakry', lat: 9.509, lon: -13.712, mapX: 596, mapY: 327, labelDx: -12, labelDy: -3, labelAnchor: 'end' },
  { id: 'banjul', lat: 13.447, lon: -16.573, mapX: 571, mapY: 293, labelDx: -11, labelDy: 12, labelAnchor: 'end' },
  { id: 'dakar', lat: 14.685, lon: -17.43, mapX: 564, mapY: 282, labelDx: -10, labelDy: -7, labelAnchor: 'end' },
]

export const DEFAULT_PORT_ID: PortId = 'tema'

export const SAMPLE_TRACKING_ID = 'AT-2048'

export function getPort(id: PortId): Port {
  const port = PORTS.find((item) => item.id === id)
  if (!port) {
    throw new Error(`Unknown port: ${id}`)
  }
  return port
}

export function isPortId(value: string): value is PortId {
  return PORTS.some((port) => port.id === value)
}
