const motionKey = 'yaohan-hero-motion-paused'

export function setupHeroMotion(hero: HTMLElement) {
  const video = hero.querySelector<HTMLVideoElement>('[data-hero-video]')
  const toggle = hero.querySelector<HTMLButtonElement>('[data-hero-motion-toggle]')
  const source = video?.dataset.src
  if (!video || !toggle || !source) return

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection
  const listeners = new AbortController()
  const { signal } = listeners
  const rect = hero.getBoundingClientRect()
  let onScreen = rect.bottom > 0 && rect.top < innerHeight
  let explicitlyEnabled = false
  let paused = false
  try {
    paused = localStorage.getItem(motionKey) === 'true'
  } catch {
    // Keep the current page usable when storage is unavailable.
  }

  video.muted = true
  toggle.hidden = false
  const enabled = () => !paused && (explicitlyEnabled || (!reducedMotion.matches && !connection?.saveData))

  function syncMotion() {
    if (!toggle || !video || !source) return
    const allowed = enabled()
    const running = allowed && onScreen && !document.hidden
    hero.dataset.heroMotion = running ? 'running' : 'paused'
    toggle.textContent = allowed ? 'Pause motion' : 'Play motion'
    if (!running) {
      video.pause()
      return
    }
    if (!video.hasAttribute('src')) video.src = source
    // If the browser blocks playback, the gradient stays visible.
    if (video.paused) void video.play().catch(() => {})
  }

  video.addEventListener('playing', () => { hero.dataset.heroVideoReady = 'true' }, { signal })
  video.addEventListener('error', () => { delete hero.dataset.heroVideoReady }, { signal })
  toggle.addEventListener('click', () => {
    paused = enabled()
    explicitlyEnabled = !paused
    try {
      localStorage.setItem(motionKey, String(paused))
    } catch {
      // The button still works until the user leaves this page.
    }
    syncMotion()
  }, { signal })

  const syncPreference = () => {
    explicitlyEnabled = false
    syncMotion()
  }
  reducedMotion.addEventListener('change', syncPreference, { signal })
  connection?.addEventListener('change', syncPreference, { signal })
  document.addEventListener('visibilitychange', syncMotion, { signal })
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    syncMotion()
  })
  observer.observe(hero)
  document.addEventListener('astro:before-swap', () => {
    observer.disconnect()
    listeners.abort()
    video.pause()
  }, { once: true })

  syncMotion()
}
