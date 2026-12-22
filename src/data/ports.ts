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
}

export const BALTIMORE = {
  lat: 39.2667,
  lon: -76.5794,
  mapX: 78,
  mapY: 92,
}

export const PORTS: Port[] = [
  { id: 'lagos', lat: 6.4474, lon: 3.3903, mapX: 428, mapY: 248 },
  { id: 'cotonou', lat: 6.351, lon: 2.433, mapX: 414, mapY: 252 },
  { id: 'lome', lat: 6.137, lon: 1.29, mapX: 400, mapY: 256 },
  { id: 'tema', lat: 5.633, lon: -0.016, mapX: 386, mapY: 258 },
  { id: 'abidjan', lat: 5.294, lon: -4.012, mapX: 368, mapY: 256 },
  { id: 'monrovia', lat: 6.348, lon: -10.798, mapX: 348, mapY: 244 },
  { id: 'freetown', lat: 8.49, lon: -13.234, mapX: 338, mapY: 226 },
  { id: 'conakry', lat: 9.509, lon: -13.712, mapX: 334, mapY: 214 },
  { id: 'banjul', lat: 13.447, lon: -16.573, mapX: 328, mapY: 188 },
  { id: 'dakar', lat: 14.685, lon: -17.43, mapX: 324, mapY: 174 },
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
