const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

document.addEventListener('astro:page-load', () => {
  const portfolio = document.querySelector('.terminal-portfolio')
  if (!portfolio || reducedMotion.matches) return

  const active = new Set<Animation>()
  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const element = entry.target
          observer?.unobserve(element)
          if (element.matches(':focus-within') || reducedMotion.matches) continue

          const index = Number((element as HTMLElement).dataset.reveal) || 0
          const animation = element.animate(
            [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 600, delay: index * 85, easing: 'cubic-bezier(.2,.65,.25,1)', fill: 'both' },
          )
          active.add(animation)
          animation.onfinish = () => {
            active.delete(animation)
            animation.cancel()
          }
        }
      }, { threshold: 0.08 })
    : undefined

  portfolio.querySelectorAll('[data-reveal]').forEach((element) => observer?.observe(element))

  const name = portfolio.querySelector<HTMLElement>('[data-type-name]')
  const original = name?.querySelector<HTMLElement>('[data-type-source]')
  const typed = name?.querySelector<HTMLElement>('[data-type-output]')
  let typingTimer: number | undefined

  const stopTyping = () => {
    window.clearTimeout(typingTimer)
    name?.classList.remove('is-typing')
  }

  if (name && original && typed) {
    const letters = Array.from(original.textContent ?? '')
    let length = 0
    typed.textContent = ''
    name.classList.add('is-typing')

    const typeNext = () => {
      length += 1
      typed.textContent = letters.slice(0, length).join('')
      if (length < letters.length) typingTimer = window.setTimeout(typeNext, 90)
      else typingTimer = window.setTimeout(stopTyping, 360)
    }

    typingTimer = window.setTimeout(typeNext, 180)
  }

  const cancelMotion = () => {
    observer?.disconnect()
    active.forEach((animation) => animation.cancel())
    active.clear()
    stopTyping()
  }

  const onReducedMotionChange = () => {
    if (reducedMotion.matches) cancelMotion()
  }

  const onFocus = (event: Event) => {
    if (!(event.target instanceof Element)) return
    const element = event.target.closest('[data-reveal]')
    active.forEach((animation) => {
      if ((animation.effect as KeyframeEffect | null)?.target === element) {
        animation.cancel()
        active.delete(animation)
      }
    })
  }

  portfolio.addEventListener('focusin', onFocus)
  reducedMotion.addEventListener('change', onReducedMotionChange)
  document.addEventListener('astro:before-swap', () => {
    cancelMotion()
    portfolio.removeEventListener('focusin', onFocus)
    reducedMotion.removeEventListener('change', onReducedMotionChange)
  }, { once: true })
})
