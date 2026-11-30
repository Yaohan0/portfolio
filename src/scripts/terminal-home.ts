function renderAscii(art: HTMLElement, image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const width = art.clientWidth
  const height = art.clientHeight
  if (!width || !height || !image.naturalWidth) return

  const columns = Math.max(1, Math.floor(width / 6.5))
  const rows = Math.max(1, Math.floor(height / 10))
  const sample = document.createElement('canvas')
  sample.width = columns
  sample.height = rows
  const pixels = sample.getContext('2d')
  const output = canvas.getContext('2d')
  if (!pixels || !output) return

  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
  const cropWidth = width / scale
  const cropHeight = height / scale
  pixels.drawImage(
    image, (image.naturalWidth - cropWidth) * .5, (image.naturalHeight - cropHeight) * .48,
    cropWidth, cropHeight, 0, 0, columns, rows,
  )

  let data: Uint8ClampedArray
  try {
    data = pixels.getImageData(0, 0, columns, rows).data
  } catch {
    // A remote cover may render as an image but disallow reading its pixels.
    return
  }

  const ratio = Math.min(devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  output.scale(ratio, ratio)
  output.font = '9px monospace'
  output.textBaseline = 'top'

  const glyphs = ' .:;-+*=#%@'
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      const offset = (row * columns + col) * 4
      const [red, green, blue] = [data[offset], data[offset + 1], data[offset + 2]]
      const light = (.2126 * red + .7152 * green + .0722 * blue) / 255
      const glyph = glyphs[Math.round(light * (glyphs.length - 1))]
      if (glyph === ' ') continue

      const opacity = .22 + light * .64
      output.fillStyle = red > green + 18
        ? 'rgba(222, 162, 133, ' + opacity + ')'
        : 'rgba(139, 205, 219, ' + opacity + ')'
      output.fillText(glyph, col * width / columns, row * height / rows)
    }
  }
  art.classList.add('ascii-ready')
}

document.addEventListener('astro:page-load', () => {
  const art = document.querySelector<HTMLElement>('[data-ascii-art]')
  const image = art?.querySelector('img')
  const canvas = art?.querySelector('canvas')
  if (art && image && canvas) {
    const draw = () => renderAscii(art, image, canvas)
    const resize = new ResizeObserver(draw)
    resize.observe(art)
    image.addEventListener('load', draw, { once: true })
    document.addEventListener('astro:before-swap', () => {
      resize.disconnect()
      image.removeEventListener('load', draw)
    }, { once: true })
  }

  const location = document.querySelector<HTMLElement>('[data-location]')
  const time = location?.querySelector('time')
  const weather = location?.querySelector('[data-weather]')
  if (!location || !time || !weather) return

  const { timezone, latitude, longitude, temperatureUnit } = location.dataset
  const clock = new Intl.DateTimeFormat('en-SG', {
    timeZone: timezone || 'Asia/Singapore',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  })
  const updateClock = () => { time.textContent = clock.format(new Date()) }
  updateClock()
  const timer = window.setInterval(updateClock, 1000)
  const request = new AbortController()
  document.addEventListener('astro:before-swap', () => {
    clearInterval(timer)
    request.abort()
  }, { once: true })

  if (!latitude || !longitude) return
  const unit = temperatureUnit === 'fahrenheit' ? 'fahrenheit' : 'celsius'
  const params = new URLSearchParams({ latitude, longitude, current: 'temperature_2m', temperature_unit: unit })
  fetch('https://api.open-meteo.com/v1/forecast?' + params, { signal: request.signal })
    .then((response) => response.ok ? response.json() : null)
    .then((result) => {
      const temperature = result?.current?.temperature_2m
      if (Number.isFinite(temperature)) {
        weather.textContent = Math.round(temperature) + (unit === 'fahrenheit' ? '°F' : '°C')
      }
    })
    .catch(() => { /* The location and clock still work if weather is unavailable. */ })
})
