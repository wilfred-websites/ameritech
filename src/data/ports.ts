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
  mapX: 118,
  mapY: 96,
}

export const PORTS: Port[] = [
  { id: 'lagos', lat: 6.4474, lon: 3.3903, mapX: 722, mapY: 242, labelDx: 0, labelDy: -14, labelAnchor: 'middle' },
  { id: 'cotonou', lat: 6.351, lon: 2.433, mapX: 702, mapY: 246, labelDx: 0, labelDy: 20, labelAnchor: 'middle' },
  { id: 'lome', lat: 6.137, lon: 1.29, mapX: 676, mapY: 250, labelDx: 0, labelDy: -16, labelAnchor: 'middle' },
  { id: 'tema', lat: 5.633, lon: -0.016, mapX: 648, mapY: 252, labelDx: 0, labelDy: 20, labelAnchor: 'middle' },
  { id: 'abidjan', lat: 5.294, lon: -4.012, mapX: 616, mapY: 250, labelDx: 0, labelDy: -16, labelAnchor: 'middle' },
  { id: 'monrovia', lat: 6.348, lon: -10.798, mapX: 586, mapY: 242, labelDx: -12, labelDy: 12, labelAnchor: 'end' },
  { id: 'freetown', lat: 8.49, lon: -13.234, mapX: 560, mapY: 228, labelDx: -12, labelDy: 4, labelAnchor: 'end' },
  { id: 'conakry', lat: 9.509, lon: -13.712, mapX: 544, mapY: 208, labelDx: -12, labelDy: 4, labelAnchor: 'end' },
  { id: 'banjul', lat: 13.447, lon: -16.573, mapX: 530, mapY: 186, labelDx: -12, labelDy: 4, labelAnchor: 'end' },
  { id: 'dakar', lat: 14.685, lon: -17.43, mapX: 520, mapY: 164, labelDx: -12, labelDy: -6, labelAnchor: 'end' },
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
