import * as THREE from 'three'

/**
 * Procedural surface maps for galvanized steel. Generated in a canvas so the
 * scene needs no external texture assets, while still giving the tubes
 * micro-variation in roughness and a faint mill-scale bump.
 */
export function createGalvanizedMaps(size = 256) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#b4b4b4'
  ctx.fillRect(0, 0, size, size)

  // fine spangle: small bright/dark grains typical of galvanized tube
  for (let i = 0; i < 2600; i += 1) {
    const x = Math.random() * size
    const y = Math.random() * size
    const radius = Math.random() * 2.2 + 0.3
    const bright = Math.random() > 0.5
    ctx.fillStyle = bright
      ? `rgba(255,255,255,${Math.random() * 0.16})`
      : `rgba(0,0,0,${Math.random() * 0.14})`
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
  }

  // lengthwise handling marks / scratches
  for (let i = 0; i < 70; i += 1) {
    const y = Math.random() * size
    ctx.strokeStyle = `rgba(255,255,255,${Math.random() * 0.1})`
    ctx.lineWidth = Math.random() * 0.9 + 0.2
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(size, y + (Math.random() - 0.5) * 8)
    ctx.stroke()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(2, 5)
  texture.anisotropy = 4
  return texture
}

/**
 * Dark concrete facade with window bands, plus a matching emissive map so a
 * few windows read as lit at dusk. Used for the building behind the scaffold.
 */
export function createFacadeMaps(cols = 7, rows = 6) {
  const w = 512
  const h = 512
  const mapCanvas = document.createElement('canvas')
  const emissiveCanvas = document.createElement('canvas')
  mapCanvas.width = mapCanvas.height = w
  emissiveCanvas.width = emissiveCanvas.height = h
  const ctx = mapCanvas.getContext('2d')
  const ectx = emissiveCanvas.getContext('2d')

  ctx.fillStyle = '#39475b'
  ctx.fillRect(0, 0, w, h)

  // concrete grain
  for (let i = 0; i < 5200; i += 1) {
    const shade = Math.random() > 0.5 ? 255 : 0
    ctx.fillStyle = `rgba(${shade},${shade},${shade},${Math.random() * 0.045})`
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2)
  }

  ectx.fillStyle = '#000000'
  ectx.fillRect(0, 0, w, h)

  const marginX = 26
  const marginY = 22
  const cellW = (w - marginX * 2) / cols
  const cellH = (h - marginY * 2) / rows

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const x = marginX + col * cellW + cellW * 0.16
      const y = marginY + row * cellH + cellH * 0.18
      const ww = cellW * 0.68
      const wh = cellH * 0.54

      ctx.fillStyle = '#0b111c'
      ctx.fillRect(x, y, ww, wh)

      // faint sky reflection in the glass
      const grad = ctx.createLinearGradient(x, y, x, y + wh)
      grad.addColorStop(0, 'rgba(120,150,190,0.22)')
      grad.addColorStop(0.55, 'rgba(60,80,110,0.05)')
      grad.addColorStop(1, 'rgba(10,16,26,0.1)')
      ctx.fillStyle = grad
      ctx.fillRect(x, y, ww, wh)

      if (Math.random() > 0.72) {
        const warm = Math.random() > 0.35 ? '#ffbd7a' : '#cfe0ff'
        ectx.fillStyle = warm
        ectx.globalAlpha = 0.55 + Math.random() * 0.4
        ectx.fillRect(x + 1, y + 1, ww - 2, wh - 2)
        ectx.globalAlpha = 1
      }

      ctx.strokeStyle = 'rgba(0,0,0,0.45)'
      ctx.lineWidth = 2
      ctx.strokeRect(x, y, ww, wh)
    }
  }

  const map = new THREE.CanvasTexture(mapCanvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.repeat.set(2, 2)

  const emissiveMap = new THREE.CanvasTexture(emissiveCanvas)
  emissiveMap.colorSpace = THREE.SRGBColorSpace
  emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping
  emissiveMap.repeat.set(2, 2)

  return { map, emissiveMap }
}

/**
 * Equirectangular sky used as the scene environment: gives the galvanized
 * tubes a believable warm-horizon / cool-zenith reflection without shipping
 * an HDR file or extra geometry.
 */
export function createSkyEnvironment(width = 1024) {
  const height = width / 2
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  const gradient = ctx.createLinearGradient(0, 0, 0, height)
  gradient.addColorStop(0, '#12305a')
  gradient.addColorStop(0.2, '#2a4e7c')
  gradient.addColorStop(0.34, '#54779c')
  gradient.addColorStop(0.43, '#a3928c')
  gradient.addColorStop(0.48, '#e8a86f')
  gradient.addColorStop(0.51, '#ffc78f')
  gradient.addColorStop(0.55, '#8a5f3f')
  gradient.addColorStop(0.72, '#33261c')
  gradient.addColorStop(1, '#11141b')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)

  // soft cloud bands lit from below by the low sun
  const random = createSeededRandom(77)
  for (let i = 0; i < 90; i += 1) {
    const cy = height * (0.16 + random() * 0.32)
    const cx = random() * width
    const rx = width * (0.02 + random() * 0.1)
    const ry = height * (0.008 + random() * 0.032)
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx)
    const warm = cy > height * 0.4
    glow.addColorStop(0, warm ? 'rgba(255,198,152,0.18)' : 'rgba(150,176,210,0.11)')
    glow.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  const sunX = width * 0.9
  const sunY = height * 0.45
  const glow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, width * 0.22)
  glow.addColorStop(0, 'rgba(255,236,205,1)')
  glow.addColorStop(0.12, 'rgba(255,206,150,0.85)')
  glow.addColorStop(0.45, 'rgba(255,160,90,0.28)')
  glow.addColorStop(1, 'rgba(255,140,70,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)

  const texture = new THREE.CanvasTexture(canvas)
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export function createSeededRandom(seed = 1337) {
  let value = seed >>> 0
  return () => {
    value += 0x6d2b79f5
    let t = value
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
