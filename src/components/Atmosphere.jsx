import { useEffect, useRef } from 'react'

const HEX_TOKENS = [
  '01001001', '0x4A', '11010110', '0xFF', '00101101', '0x1C',
  '10110010', '0x8E', '01110100', '0x0A', '11001011', '0x3F',
  '01010110', '0x9D', '10110100', '0x7E', '00111010', '0x2B',
  '11100101', '0x54', '01001110', '0xC1', '10010011', '0x0F',
  '01101001', '0x6D', '11010010', '0x48', '00101110', '0x9A',
]

function buildCells(width, height) {
  const cells = []
  const colStep = 76
  const rowStep = 24
  const cols = Math.ceil(width / colStep) + 1
  const rows = Math.ceil(height / rowStep) + 1

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const text = HEX_TOKENS[(r * 7 + c * 3) % HEX_TOKENS.length]
      cells.push({
        x: c * colStep + (r % 2 === 0 ? 8 : 28),
        y: r * rowStep + 8,
        text,
        isBlue: (r + c) % 2 === 0,
      })
    }
  }
  return cells
}

export function Atmosphere({ variant = 'hero' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let cells = []
    let puffs = []
    let rafId = null
    let lastAddTime = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      cells = buildCells(width, height)
    }

    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const render = () => {
      if (!width || !height) {
        resize()
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      puffs = puffs.filter((p) => p.alpha > 0.02)
      if (puffs.length === 0) {
        rafId = null
        return
      }

      // 1. Update puffs & draw subtle soft smoke mist
      for (const p of puffs) {
        p.r += (p.maxR - p.r) * 0.12
        p.y -= 0.35
        p.alpha *= 0.96

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
        grad.addColorStop(0, `rgba(226, 232, 240, ${p.alpha * 0.45})`)
        grad.addColorStop(0.55, `rgba(226, 232, 240, ${p.alpha * 0.22})`)
        grad.addColorStop(1, 'rgba(248, 249, 251, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // 2. Draw binary/hex tokens inside the smoke puffs directly
      ctx.font = '700 12px ui-monospace, SFMono-Regular, Menlo, monospace'
      ctx.textBaseline = 'top'

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i]
        let bestAlpha = 0

        for (let j = 0; j < puffs.length; j++) {
          const p = puffs[j]
          const dx = cell.x + 24 - p.x
          const dy = cell.y + 6 - p.y
          const distSq = dx * dx + dy * dy
          const rSq = p.r * p.r
          if (distSq < rSq) {
            const falloff = 1 - Math.sqrt(distSq) / p.r
            const a = p.alpha * falloff * 0.85
            if (a > bestAlpha) bestAlpha = a
          }
        }

        if (bestAlpha > 0.03) {
          ctx.globalAlpha = Math.min(bestAlpha, 0.75)
          ctx.fillStyle = cell.isBlue ? '#52525B' : '#71717A'
          ctx.fillText(cell.text, cell.x, cell.y)
        }
      }

      ctx.globalAlpha = 1
      rafId = requestAnimationFrame(render)
    }

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(render)
      }
    }

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      if (
        !rect.width ||
        !rect.height ||
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        return
      }

      const now = performance.now()
      if (now - lastAddTime < 22) return
      lastAddTime = now

      puffs.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 28,
        maxR: 155,
        alpha: 0.9,
      })

      if (puffs.length > 32) {
        puffs.shift()
      }

      startLoop()
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('pointermove', handleMove, { passive: true })

    return () => {
      ro.disconnect()
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('pointermove', handleMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [variant])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      style={{
        maskImage:
          'linear-gradient(to bottom, black 0%, black 65%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, black 0%, black 65%, transparent 100%)',
      }}
    >
      {/* Bright soft ambient light washes (Footer only) */}
      {variant !== 'hero' && (
        <>
          <div
            className="ambient-drift absolute -top-[20%] right-[4%] h-[52vw] w-[52vw] max-h-[680px] max-w-[680px] rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(226, 232, 240, 0.72) 0%, rgba(248, 249, 251, 0) 72%)',
            }}
          />
          <div
            className="ambient-drift absolute -bottom-[15%] -left-[10%] h-[48vw] w-[48vw] max-h-[600px] max-w-[600px] rounded-full opacity-50 blur-3xl"
            style={{
              animationDelay: '-8s',
              background:
                'radial-gradient(circle, rgba(226, 232, 240, 0.78) 0%, rgba(248, 249, 251, 0) 70%)',
            }}
          />
        </>
      )}

      {/* Interactive Smoke-Reveal Data Matrix Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle tactile paper grain */}
      <svg className="h-full w-full opacity-[0.02]">
        <filter id={`paper-grain-${variant}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter={`url(#paper-grain-${variant})`}
        />
      </svg>
    </div>
  )
}
