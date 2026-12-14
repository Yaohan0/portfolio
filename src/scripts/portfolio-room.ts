import { setupHeroMotion } from './hero-motion'

type Appearance = {
  accent: 'lavender' | 'mint' | 'blue'
  tone: 'dark' | 'light'
  view: 'grid' | 'list'
}

const storageKey = 'yaohan-portfolio-appearance'
const defaults: Appearance = { accent: 'lavender', tone: 'dark', view: 'grid' }

function readAppearance(): Appearance {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}')
    return {
      accent: saved?.accent === 'mint' || saved?.accent === 'blue' ? saved.accent : defaults.accent,
      tone: saved?.tone === 'light' ? 'light' : defaults.tone,
      view: saved?.view === 'list' ? 'list' : defaults.view,
    }
  } catch {
    return { ...defaults }
  }
}

export function setupPortfolioRoom() {
  const room = document.querySelector<HTMLElement>('[data-room]')
  if (!room || room.dataset.roomReady === 'true') return
  const search = room.querySelector<HTMLInputElement>('[data-search]')
  const results = room.querySelector<HTMLElement>('[data-results]')
  const empty = room.querySelector<HTMLElement>('[data-empty]')
  const toggle = room.querySelector<HTMLButtonElement>('[data-toggle-tone]')
  const preferences = room.querySelector<HTMLDetailsElement>('.room-preferences')
  if (!search || !results || !empty || !toggle || !preferences) return

  room.dataset.roomReady = 'true'
  const hero = room.querySelector<HTMLElement>('.room-hero')
  if (hero) setupHeroMotion(hero)
  room.querySelectorAll<HTMLElement>('[data-enhance]').forEach((control) => { control.hidden = false })
  const entries = [...room.querySelectorAll<HTMLElement>('[data-entry]')].map((element) => ({
    element,
    category: element.dataset.entryCategory,
    text: element.textContent?.toLowerCase().replace(/\s+/g, ' ') ?? '',
  }))
  const categoryButtons = [...room.querySelectorAll<HTMLButtonElement>('[data-category]')]
  const accentButtons = [...room.querySelectorAll<HTMLButtonElement>('[data-accent]')]
  const viewButtons = [...room.querySelectorAll<HTMLButtonElement>('[data-view]')]
  let activeCategory = 'all'
  const appearance = readAppearance()

  function updateResults() {
    if (!search || !results || !empty) return
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
    let count = 0
    for (const entry of entries) {
      entry.element.hidden = !(
        (activeCategory === 'all' || entry.category === activeCategory) &&
        terms.every((term) => entry.text.includes(term))
      )
      if (!entry.element.hidden) count++
    }
    empty.hidden = count !== 0
    results.textContent = `${count} ${count === 1 ? 'project' : 'projects'}`
  }

  function updateAppearance() {
    if (!room || !toggle) return
    room.dataset.roomAccent = appearance.accent
    room.dataset.roomTone = appearance.tone
    room.dataset.roomView = appearance.view
    toggle.setAttribute('aria-pressed', String(appearance.tone === 'light'))
    for (const button of accentButtons) button.setAttribute('aria-pressed', String(button.dataset.accent === appearance.accent))
    for (const button of viewButtons) button.setAttribute('aria-pressed', String(button.dataset.view === appearance.view))
    try {
      localStorage.setItem(storageKey, JSON.stringify(appearance))
    } catch {
      // Appearance also works in browsers that don't allow local preferences.
    }
  }

  for (const button of categoryButtons) {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category || 'all'
      for (const other of categoryButtons) other.setAttribute('aria-pressed', String(other.dataset.category === activeCategory))
      updateResults()
      if (button.closest('.room-rail-list')) room.querySelector('#records')?.scrollIntoView({ block: 'start' })
    })
  }
  search.addEventListener('input', updateResults)
  room.querySelector('[data-open-search]')?.addEventListener('click', () => {
    room.querySelector('#records')?.scrollIntoView({ block: 'start' })
    search.focus({ preventScroll: true })
  })
  for (const button of accentButtons) {
    button.addEventListener('click', () => {
      const accent = button.dataset.accent
      if (accent !== 'lavender' && accent !== 'mint' && accent !== 'blue') return
      appearance.accent = accent
      updateAppearance()
    })
  }
  for (const button of viewButtons) {
    button.addEventListener('click', () => {
      appearance.view = button.dataset.view === 'list' ? 'list' : 'grid'
      updateAppearance()
    })
  }
  toggle.addEventListener('click', () => {
    appearance.tone = appearance.tone === 'dark' ? 'light' : 'dark'
    updateAppearance()
  })
  room.addEventListener('click', (event) => {
    if (preferences.open && event.target instanceof Node && !preferences.contains(event.target)) preferences.open = false
  })
  preferences.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return
    preferences.open = false
    preferences.querySelector('summary')?.focus()
  })
  updateAppearance()
}
