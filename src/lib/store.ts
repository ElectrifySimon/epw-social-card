import { Content, DEFAULT_LABEL, BGS } from './types'
import { sessions } from './programme'

const KEY = 'epw-card:v1'

export function starterContent(): Content {
  return {
    sessionId: (sessions.find((s) => s.number === 1) ?? sessions[0])?.id ?? '',
    bg: 1,
    name: '',
    label: DEFAULT_LABEL,
  }
}

export function loadContent(): Content {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return starterContent()
    const saved = JSON.parse(raw) as Partial<Content>
    // a returning browser keeps its old payload; artwork 4 no longer exists, so
    // an id with no swatch falls back instead of painting "url(undefined)"
    if (!BGS.some((b) => b.id === saved.bg)) saved.bg = 1
    return { ...starterContent(), ...saved }
  } catch {
    return starterContent()
  }
}

export function saveContent(c: Content) {
  try {
    localStorage.setItem(KEY, JSON.stringify(c))
  } catch {
    /* a full quota is not worth interrupting the card */
  }
}
