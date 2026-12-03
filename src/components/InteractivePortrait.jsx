import { useState, useRef, useEffect } from 'react'

export function InteractivePortrait({ photo, revealPhoto, name }) {
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const leftStrapRef = useRef(null)
  const rightStrapRef = useRef(null)
  const claspRef = useRef(null)
  const cardRef = useRef(null)

  const physicsRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    targetX: 0,
    targetY: 0,
    dragging: false,
    startX: 0,
    startY: 0,
  })

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let rafId = 0
    const start = performance.now()

    const step = (now) => {
      const p = physicsRef.current
      const t = reducedMotion ? 0 : (now - start) * 0.001

      if (!p.dragging) {
        const idleX = reducedMotion ? 0 : Math.sin(t * 1.2) * 2.4
        const idleY = reducedMotion ? 0 : Math.cos(t * 1.8) * 0.8
        const ax = (idleX - p.x) * 0.1
        const ay = (idleY - p.y) * 0.12
        p.vx = (p.vx + ax) * 0.87
        p.vy = (p.vy + ay) * 0.85
        p.x += p.vx
        p.y += p.vy
      } else {
        const prevX = p.x
        const prevY = p.y
        p.x += (p.targetX - p.x) * 0.48
        p.y += (p.targetY - p.y) * 0.48
        p.vx = p.x - prevX
        p.vy = p.y - prevY
      }

      // Nail pin is fixed at (80, 10); clasp sits at (80 + p.x, 54 + p.y)
      const nx = 80
      const ny = 10
      const cx = 80 + p.x
      const cy = 54 + p.y

      if (leftStrapRef.current && rightStrapRef.current) {
        const midY = (ny + cy) * 0.5
        leftStrapRef.current.setAttribute(
          'd',
          `M ${nx - 3.5} ${ny} Q ${nx - 6 + p.x * 0.25} ${midY} ${cx - 2.5} ${cy}`
        )
        rightStrapRef.current.setAttribute(
          'd',
          `M ${nx + 3.5} ${ny} Q ${nx + 6 + p.x * 0.25} ${midY} ${cx + 2.5} ${cy}`
        )
      }

      if (claspRef.current) {
        const tilt = -p.x * 0.35 - p.vx * 0.5
        claspRef.current.setAttribute(
          'transform',
          `translate(${p.x.toFixed(2)}, ${p.y.toFixed(2)}) rotate(${tilt.toFixed(2)}, 80, 54)`
        )
      }

      if (cardRef.current) {
        const rotZ = -p.x * 0.28 - p.vx * 0.5
        cardRef.current.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0px) rotate(${rotZ.toFixed(2)}deg)`
      }

      if (!reducedMotion || p.dragging || Math.abs(p.x) > 0.05 || Math.abs(p.y) > 0.05) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const p = physicsRef.current
    p.dragging = true
    p.startX = e.clientX - p.x
    p.startY = e.clientY - p.y
    setIsDragging(true)
  }

  const handlePointerMove = (e) => {
    const p = physicsRef.current
    if (!p.dragging) return
    const rawX = e.clientX - p.startX
    const rawY = e.clientY - p.startY
    p.targetX = Math.max(-56, Math.min(56, rawX * 0.8))
    p.targetY = Math.max(-10, Math.min(36, rawY * 0.7))
  }

  const handlePointerUp = () => {
    physicsRef.current.dragging = false
    setIsDragging(false)
  }

  if (!photo) return null

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Nail / pin + short black lanyard loop */}
      <svg
        viewBox="0 0 160 72"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none relative z-20 h-[68px] w-[160px] overflow-visible"
      >
        <defs>
          <filter
            id="pin-shadow"
            x="-35%"
            y="-20%"
            width="170%"
            height="170%"
          >
            <feDropShadow
              dx="1"
              dy="3"
              stdDeviation="2"
              floodColor="#09090B"
              floodOpacity="0.22"
            />
          </filter>
        </defs>

        <g filter="url(#pin-shadow)">
          {/* Short white lanyard loop hooked onto the nail */}
          <path
            ref={leftStrapRef}
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            ref={rightStrapRef}
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Metallic nail / pin head */}
          <circle cx="80" cy="10" r="6" fill="#94A3B8" />
          <circle cx="80" cy="10" r="4.5" fill="#CBD5E1" />
          <circle cx="78.5" cy="8.5" r="1.6" fill="#FFFFFF" />

          {/* Light silver collar & ring */}
          <g ref={claspRef}>
            <rect x="74" y="50" width="12" height="6.5" rx="2" fill="#CBD5E1" />
            <circle
              cx="80"
              cy="61"
              r="4"
              stroke="#94A3B8"
              strokeWidth="2"
              fill="#F8F9FB"
            />
          </g>
        </g>
      </svg>

      {/* Draggable photo-only card */}
      <figure
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ transformOrigin: 'top center' }}
        className={`relative z-20 -mt-2 w-[108px] touch-none select-none sm:w-[120px] ${isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
      >
        <div className="rounded-md border border-[#E5E7EB] bg-white p-1.5 shadow-[0_14px_28px_-14px_rgba(24,24,27,0.2)]">
          <div
            aria-hidden="true"
            className="mx-auto mb-1.5 h-1.5 w-6 rounded-full bg-[#E5E7EB]"
          />

          <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-[#EFF2F7]">
            <img
              src={photo}
              alt={name}
              draggable={false}
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-top mix-blend-multiply transition-all duration-500 ease-out ${isHovered && revealPhoto
                  ? 'scale-[1.03] opacity-0'
                  : 'scale-100 opacity-100'
                }`}
            />

            {revealPhoto && (
              <img
                src={revealPhoto}
                alt={`${name} alternate portrait`}
                draggable={false}
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-top mix-blend-multiply transition-all duration-500 ease-out ${isHovered ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
                  }`}
              />
            )}
          </div>
        </div>
      </figure>
    </div>
  )
}
