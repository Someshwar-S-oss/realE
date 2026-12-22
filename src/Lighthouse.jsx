import { useEffect, useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

const TURN = 9000 // ms per rotation
const REST = 0.42 // angle shown when motion is reduced

// A lamp turning on a vertical axis, seen from the beach. cos = how far the beam points
// sideways, sin = how far it points at us, so it foreshortens and flares as it passes.
function draw(ctx, w, h, angle) {
  const phone = w < h
  const x = w * (phone ? 0.196 : 0.271)
  const y = h * (phone ? 0.617 : 0.592)
  const unit = phone ? w * 1.5 : w * 0.6
  const lampR = h * 0.012

  ctx.clearRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'lighter'

  const side = Math.cos(angle)
  const toward = Math.sin(angle)
  const across = Math.abs(side)
  const length = unit * (0.08 + 0.92 * across)
  const spread = unit * (0.075 + 0.05 * toward) // half-height at the far end, wider as it nears us
  const strength = across ** 0.7 * (0.75 + 0.45 * toward)
  const dir = Math.sign(side) || 1

  const fade = ctx.createLinearGradient(x, 0, x + dir * length, 0)
  for (const [stop, k] of [[0, 1], [0.12, 0.66], [0.35, 0.36], [0.65, 0.13], [1, 0]])
    fade.addColorStop(stop, `rgba(255, 226, 178, ${k * strength * 0.085})`)
  ctx.fillStyle = fade
  // stacked cones, wide to narrow, give the beam a bright core and no visible edge
  for (let i = 14; i > 0; i--) {
    const s = spread * (i / 14) ** 1.3
    const root = lampR * 0.35 * (i / 14)
    ctx.beginPath()
    ctx.moveTo(x, y - root)
    ctx.lineTo(x + dir * length, y - s)
    ctx.lineTo(x + dir * length, y + s)
    ctx.lineTo(x, y + root)
    ctx.fill()
  }

  const flash = Math.max(0, toward) ** 14 // brief, as the beam crosses our eye line
  const halo = (r, alpha) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(255, 238, 206, ${alpha})`)
    g.addColorStop(0.18, `rgba(255, 205, 135, ${alpha * 0.42})`)
    g.addColorStop(0.5, `rgba(242, 165, 65, ${alpha * 0.1})`)
    g.addColorStop(1, 'rgba(242, 165, 65, 0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  halo(lampR * 2.6, 0.75)
  halo(lampR * (5 + 9 * flash), 0.22 + 0.6 * flash)
}

export default function Lighthouse() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const visible = useInView(ref)

  useEffect(() => {
    if (!visible) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf
    const frame = (t) => {
      // half resolution: everything here is soft light
      const w = Math.round(canvas.clientWidth / 2)
      const h = Math.round(canvas.clientHeight / 2)
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h })
      draw(ctx, w, h, still ? REST : (t / TURN) * Math.PI * 2)
      if (!still) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    const onResize = () => still && frame(0)
    addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', onResize) }
  }, [visible, still])

  return <canvas ref={ref} className="lighthouse" aria-hidden="true" />
}
