import { useEffect, useRef } from 'react'

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)) // ~137.508 deg
const DATA_LABELS = [
  '01',
  '10',
  '0x4A',
  '11',
  '0xFF',
  '0101',
  '0x0A',
  'λ',
  'Σ',
  '0x1F',
  '101',
  '00',
  'Δ',
  'π',
  '0xC1',
]

function cubicPoint(p0, p1, p2, p3, u) {
  const m = 1 - u
  const x = m * m * m * p0[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u * u * u * p3[0]
  const y = m * m * m * p0[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u * u * u * p3[1]
  const tx = 3 * m * m * (p1[0] - p0[0]) + 6 * m * u * (p2[0] - p1[0]) + 3 * u * u * (p3[0] - p2[0])
  const ty = 3 * m * m * (p1[1] - p0[1]) + 6 * m * u * (p2[1] - p1[1]) + 3 * u * u * (p3[1] - p2[1])
  return { x, y, angle: Math.atan2(ty, tx) }
}

function drawMicroLeaf(ctx, x, y, angle, len, fill, stroke) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.quadraticCurveTo(len * 0.48, -len * 0.34, len, 0)
  ctx.quadraticCurveTo(len * 0.48, len * 0.34, 0, 0)
  ctx.closePath()
  if (fill) {
    ctx.fillStyle = fill
    ctx.fill()
  }
  ctx.strokeStyle = stroke
  ctx.lineWidth = 0.75
  ctx.stroke()
  ctx.restore()
}

export function DataFlower({ anchorRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = null
    let mouseX = -999
    let mouseY = -999

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
    }

    const handleLeave = () => {
      mouseX = -999
      mouseY = -999
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mouseleave', handleLeave, { passive: true })

    const start = performance.now()

    const drawPetalLayer = (
      cx,
      cy,
      maxR,
      petals,
      rot,
      stroke,
      fill,
      lineW,
      power = 0.72,
      drawMidRib = false
    ) => {
      const steps = 260
      ctx.beginPath()
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2
        const r = maxR * Math.pow(Math.abs(Math.sin((petals / 2) * theta)), power)
        const angle = theta + rot
        const x = cx + Math.cos(angle) * r
        const y = cy + Math.sin(angle) * r
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      if (fill) {
        ctx.fillStyle = fill
        ctx.fill()
      }
      if (stroke) {
        ctx.strokeStyle = stroke
        ctx.lineWidth = lineW
        ctx.stroke()
      }

      if (drawMidRib) {
        ctx.save()
        ctx.strokeStyle = 'rgba(113, 113, 122, 0.22)'
        ctx.lineWidth = 0.75
        for (let p = 0; p < petals; p++) {
          const peakAngle = ((2 * p + 1) * Math.PI) / petals + rot
          ctx.beginPath()
          ctx.moveTo(cx, cy)
          ctx.lineTo(
            cx + Math.cos(peakAngle) * maxR * 0.88,
            cy + Math.sin(peakAngle) * maxR * 0.88
          )
          ctx.stroke()
        }
        ctx.restore()
      }
    }

    const drawOrbitRing = (cx, cy, r, dash, alpha) => {
      ctx.save()
      ctx.beginPath()
      ctx.setLineDash(dash)
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(113, 113, 122, ${alpha})`
      ctx.lineWidth = 0.75
      ctx.stroke()
      ctx.restore()
    }

    const render = (now) => {
      if (!width || !height) {
        if (!reducedMotion) rafId = requestAnimationFrame(render)
        return
      }

      const t = reducedMotion ? 0 : (now - start) * 0.001
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const drawFlowerLayers = (fx, fy, radius, timeVal, showOrbits) => {
        const breathe = 1

        if (showOrbits) {
          drawOrbitRing(fx, fy, radius * 0.72 * breathe, [2, 6], 0.18)
          drawOrbitRing(fx, fy, radius * 1.24 * breathe, [3, 8], 0.14)
        }

        // 0b. Backmost full crown of 8 darker slate-gray botanical leaves framing the entire flower
        drawPetalLayer(
          fx,
          fy,
          radius * 1.40 * breathe,
          8,
          -timeVal * 0.012 + 0.12,
          'rgba(63, 63, 70, 0.56)',
          'rgba(82, 82, 91, 0.36)',
          1.05,
          1.05,
          true
        )

        // 1. Largest backmost petal layer (16 broad petals framing the entire bloom)
        drawPetalLayer(
          fx,
          fy,
          radius * 1.28 * breathe,
          16,
          timeVal * 0.018,
          'rgba(113, 113, 122, 0.32)',
          'rgba(244, 244, 246, 0.90)',
          0.9,
          0.78
        )

        // 2. Calyx / Sepals (kelopak bawah 5 daun runcing, solid fill so tidak tembus)
        drawPetalLayer(
          fx,
          fy,
          radius * 1.14 * breathe,
          5,
          -timeVal * 0.025 + 0.18,
          'rgba(113, 113, 122, 0.36)',
          'rgba(232, 233, 237, 0.92)',
          0.95,
          1.55,
          true
        )

        // 3. Thick opaque-layered rotating flower petals (tidak saling tembus)
        drawPetalLayer(
          fx,
          fy,
          radius * 1.02 * breathe,
          12,
          timeVal * 0.04,
          'rgba(113, 113, 122, 0.42)',
          'rgba(241, 242, 245, 0.94)',
          1.05,
          0.74
        )
        drawPetalLayer(
          fx,
          fy,
          radius * 0.82 * breathe,
          8,
          -timeVal * 0.055 + 0.35,
          'rgba(82, 82, 91, 0.42)',
          'rgba(246, 247, 249, 0.95)',
          1.0,
          0.70
        )
        drawPetalLayer(
          fx,
          fy,
          radius * 0.62 * breathe,
          10,
          timeVal * 0.072 + 0.18,
          'rgba(82, 82, 91, 0.45)',
          'rgba(236, 237, 241, 0.95)',
          0.95,
          0.66
        )
        drawPetalLayer(
          fx,
          fy,
          radius * 0.42 * breathe,
          6,
          -timeVal * 0.09,
          'rgba(63, 63, 70, 0.48)',
          'rgba(244, 244, 246, 0.96)',
          0.95,
          0.64
        )

        // 4. Delicate radial stamen filaments emerging from behind the central petals
        ctx.save()
        ctx.strokeStyle = 'rgba(82, 82, 91, 0.32)'
        ctx.lineWidth = 0.75
        const stamenCount = 24
        for (let s = 0; s < stamenCount; s++) {
          const sa = (s / stamenCount) * Math.PI * 2 + timeVal * 0.05
          const r1 = radius * 0.12 * breathe
          const r2 = radius * (s % 2 === 0 ? 0.30 : 0.24) * breathe
          ctx.beginPath()
          ctx.moveTo(fx + Math.cos(sa) * r1, fy + Math.sin(sa) * r1)
          ctx.lineTo(fx + Math.cos(sa) * r2, fy + Math.sin(sa) * r2)
          ctx.stroke()
        }
        ctx.restore()

        // 5. Central flower petals (kelopak bunga di tengah)
        drawPetalLayer(
          fx,
          fy,
          radius * 0.24 * breathe,
          8,
          timeVal * 0.10 + 0.1,
          'rgba(63, 63, 70, 0.52)',
          'rgba(228, 229, 234, 0.96)',
          0.9,
          0.68
        )
        drawPetalLayer(
          fx,
          fy,
          radius * 0.12 * breathe,
          5,
          -timeVal * 0.12,
          'rgba(63, 63, 70, 0.58)',
          'rgba(244, 244, 246, 0.98)',
          0.85,
          0.65
        )
      }

      const isCompact = width < 768
      const canvasRect = canvas.getBoundingClientRect()

      // Keep flower and vines strictly above the bottom Hero divider line (~68px from bottom)
      const bottomLimit = Math.max(220, height - 68)

      // Main center DataFlower coordinates
      let cx = width * 0.5
      let cy = Math.min(height * 0.46, bottomLimit * 0.50)
      if (anchorRef?.current) {
        const anchorRect = anchorRef.current.getBoundingClientRect()
        if (anchorRect.width > 0) {
          cx = anchorRect.left - canvasRect.left + anchorRect.width / 2
          cy = anchorRect.top - canvasRect.top + anchorRect.height / 2
        }
      }

      const maxSafeR = Math.max(
        105,
        Math.min(cy - 14, bottomLimit - cy - 10) / 1.42
      )
      const baseRadius = Math.min(
        Math.min(width, height) * (isCompact ? 0.31 : 0.35),
        maxSafeR
      )

      // Delicate flowing botanical vines routed through open corridors (avoiding text & components)
      const vines = isCompact
        ? [
            {
              p0: [-16, height * 0.14],
              p1: [width * 0.28, height * 0.10],
              p2: [width * 0.72, bottomLimit - 28],
              p3: [width + 16, bottomLimit - 36],
              stops: [0.10, 0.20, 0.80, 0.90],
            },
          ]
        : [
            // Top-left (above Asgarindo) -> center -> mid-right (between Ibrahim & Adji)
            {
              p0: [-20, height * 0.14],
              p1: [width * 0.24, height * 0.11],
              p2: [width * 0.72, height * 0.54],
              p3: [width + 20, height * 0.55],
              stops: [0.06, 0.14, 0.22, 0.78, 0.86, 0.94],
            },
            // Mid-left (between Asgarindo & Dwiki) -> center -> top-right (above Ibrahim)
            {
              p0: [-20, height * 0.48],
              p1: [width * 0.24, height * 0.49],
              p2: [width * 0.72, height * 0.24],
              p3: [width + 20, height * 0.20],
              stops: [0.06, 0.15, 0.23, 0.77, 0.85, 0.93],
            },
            // Bottom-left (below Dwiki, above coords) -> center -> mid-right (between Ibrahim & Adji)
            {
              p0: [-20, height * 0.79],
              p1: [width * 0.24, height * 0.75],
              p2: [width * 0.68, height * 0.63],
              p3: [width + 20, height * 0.62],
              stops: [0.07, 0.16, 0.82, 0.91],
            },
          ]

      ctx.save()
      for (let vIdx = 0; vIdx < vines.length; vIdx++) {
        const v = vines[vIdx]
        ctx.beginPath()
        ctx.moveTo(v.p0[0], v.p0[1])
        ctx.bezierCurveTo(v.p1[0], v.p1[1], v.p2[0], v.p2[1], v.p3[0], v.p3[1])
        ctx.strokeStyle = 'rgba(113, 113, 122, 0.24)'
        ctx.lineWidth = 0.85
        ctx.stroke()

        v.stops.forEach((u, sIdx) => {
          const pt = cubicPoint(v.p0, v.p1, v.p2, v.p3, u)
          // Skip placing micro-leaves directly inside the main flower core
          if (Math.hypot(pt.x - cx, pt.y - cy) < baseRadius * 1.18) return
          const side = sIdx % 2 === 0 ? 1 : -1
          const breeze = Math.sin(t * 0.9 + u * 8 + vIdx) * 0.05
          const leafAngle = pt.angle + side * 0.62 + breeze
          const leafLen = 11 + (sIdx % 3) * 3
          drawMicroLeaf(
            ctx,
            pt.x,
            pt.y,
            leafAngle,
            leafLen,
            'rgba(212, 212, 216, 0.34)',
            'rgba(113, 113, 122, 0.34)'
          )
        })
      }
      ctx.restore()

      // Grand main center flower
      drawFlowerLayers(cx, cy, baseRadius, t, true)

      // 4. Rotating Fibonacci Phyllotaxis Data Seeds — dense field kept strictly inside the flower
      const seedCount = isCompact ? 96 : 168
      const spread = baseRadius * (isCompact ? 0.128 : 0.098)
      const points = []

      for (let i = 1; i <= seedCount; i++) {
        const angle = i * GOLDEN_ANGLE + t * 0.05
        const r = spread * Math.sqrt(i)
        let x = cx + Math.cos(angle) * r
        let y = cy + Math.sin(angle) * r

        const dx = x - mouseX
        const dy = y - mouseY
        const dist = Math.hypot(dx, dy)
        const nearCursor = dist > 0 && dist < 115
        if (nearCursor) {
          const push = ((115 - dist) / 115) * 15
          x += (dx / dist) * push
          y += (dy / dist) * push
        }

        points.push({ i, x, y, nearCursor })
      }

      // Subtle connecting hairlines between nearby outer data nodes
      ctx.lineWidth = 0.55
      const linkStep = isCompact ? 3 : 2
      const linkDist = baseRadius * 0.2
      for (let a = 18; a < points.length; a += linkStep) {
        const p1 = points[a]
        for (let b = a + 1; b < Math.min(a + 10, points.length); b++) {
          const p2 = points[b]
          const d = Math.hypot(p1.x - p2.x, p1.y - p2.y)
          if (d < linkDist) {
            const lineAlpha = (1 - d / linkDist) * 0.14
            ctx.strokeStyle = `rgba(82, 82, 91, ${lineAlpha})`
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      }

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.lineJoin = 'round'

      for (const { i, x, y, nearCursor } of points) {
        const progress = i / seedCount
        const dotSize = 1.45 + (1 - progress) * 1.25
        const alpha = nearCursor ? 0.88 : 0.54 - progress * 0.16

        ctx.beginPath()
        ctx.arc(x, y, dotSize, 0, Math.PI * 2)
        ctx.fillStyle =
          i % 3 === 0 || nearCursor
            ? `rgba(63, 63, 70, ${alpha})`
            : `rgba(113, 113, 122, ${alpha * 0.9})`
        ctx.fill()

        // Sparse, tasteful data labels on outer nodes (revealed when cursor approaches)
        const showLabel = nearCursor ? true : i > 54 && i % 10 === 0
        if (!showLabel) continue

        const fontSize = isCompact || progress < 0.25 ? 7.8 : 9
        const labelAlpha = nearCursor ? 0.9 : 0.42 + progress * 0.12
        const label = DATA_LABELS[i % DATA_LABELS.length]
        ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`
        ctx.fillStyle = `rgba(63, 63, 70, ${labelAlpha})`
        ctx.fillText(label, x, y - (dotSize + 6))
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseleave', handleLeave)
    }
  }, [anchorRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none"
    />
  )
}
