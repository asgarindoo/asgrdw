import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'

const VERT = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAG = `
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;

varying vec2 vUv;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(
    permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0)
  );
  vec3 m = max(
    0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
    0.0
  );
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = vUv;

  // Diagonal sweep from top-left (Asgarindo) down to bottom-center (Adji)
  float diagCenter = mix(0.76, 0.14, clamp(uv.x / 0.72, 0.0, 1.0));

  // Organic flowing simplex waves
  float n1 = snoise(vec2(uv.x * 2.4 - uTime * 0.14, uv.y * 1.8 + uTime * 0.09));
  float n2 = snoise(vec2(uv.x * 4.2 + uTime * 0.11, uv.y * 2.6 - uTime * 0.07));
  float waveOffset = n1 * 0.11 + n2 * 0.045;

  float dist = abs(uv.y - (diagCenter + waveOffset));

  // Soft wide aurora band + inner luminous core
  float band = smoothstep(0.32, 0.0, dist);
  float core = smoothstep(0.14, 0.0, dist);

  // Smooth fade before reaching right portrait & bottom/top edges
  float xFade = smoothstep(0.86, 0.45, uv.x);
  float yFade = smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.85, uv.y);

  // Flowing color mix along the aurora
  float colorMix = 0.5 + 0.5 * snoise(vec2(uv.x * 1.6 - uTime * 0.12, uv.y * 1.4));
  vec3 col = mix(uColor1, uColor2, smoothstep(0.2, 0.8, colorMix));
  col = mix(col, uColor3, core * 0.55);

  float alpha = (band * 0.34 + core * 0.22) * xFade * yFade;
  gl_FragColor = vec4(col, alpha);
}
`

export function AuroraRibbon() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const renderer = new Renderer({
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    })

    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    gl.canvas.style.width = '100%'
    gl.canvas.style.height = '100%'
    gl.canvas.style.display = 'block'
    container.appendChild(gl.canvas)

    const geometry = new Triangle(gl)
    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.offsetWidth, container.offsetHeight] },
        uColor1: { value: [0.576, 0.773, 0.992] }, // #93C5FD
        uColor2: { value: [0.506, 0.549, 0.973] }, // #818CF8
        uColor3: { value: [0.231, 0.51, 0.965] }, // #3B82F6
      },
      transparent: true,
    })

    const mesh = new Mesh(gl, { geometry, program })

    const resize = () => {
      if (!container) return
      const w = container.offsetWidth
      const h = container.offsetHeight
      if (!w || !h) return
      renderer.setSize(w, h)
      program.uniforms.uResolution.value = [w, h]
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    let rafId = null
    const start = performance.now()

    const renderFrame = (now) => {
      program.uniforms.uTime.value = (now - start) * 0.001
      renderer.render({ scene: mesh })
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      ro.disconnect()
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas)
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  )
}
