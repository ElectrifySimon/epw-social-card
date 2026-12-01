export const EVENT = {
  title: 'Energy Planning Week 2026',
  dates: '1-4 December 2026',
  venue: 'GIZ Campus Forum, Bonn',
  url: 'https://energyplanningweek.info/',
  qrLabel: 'energyplanningweek.info',
} as const

export type BgId = 1 | 2 | 3

export type Content = {
  sessionId: string
  bg: BgId
  name: string
  /** Badge line above the name. Editable, defaults to "I'm attending". */
  label: string
}

export const BGS: { id: BgId; label: string; note: string }[] = [
  { id: 1, label: 'Background 1', note: 'Title top left, full partner band in the lower third' },
  { id: 2, label: 'Background 2', note: 'Title top left, line artwork through the lower half' },
  { id: 3, label: 'Background 3', note: 'Title top left, open ground below' },
]

export const DEFAULT_LABEL = "I'm attending"

export const DIMS = { w: 1080, h: 1080 } as const
