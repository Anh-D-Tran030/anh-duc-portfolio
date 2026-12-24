import { Network, POINTS } from './network'
import { FieldShader, type Palette, type View } from './shader'

/**
 * Owns the one trained network and the one WebGL canvas behind every lit surface.
 * The hero hosts the live canvas. Project pictures and the contact panel are plain 2D
 * canvases that receive a crop of the finished field. Nothing runs once training ends,
 * except a short ease when the pointer moves the light.
 */
const TRAINING_STEPS = 900
const TRAINING_MS = 5200
const FRAME_BUDGET_MS = 4
const REST = [-0.55, 0.6]
const CROP_WIDTH = 720
const CROP_HEIGHT = 400
export const SURE = 0.8

export type Status =
  | { phase: 'idle' | 'unavailable' }
  | { phase: 'training' | 'trained'; accuracy: number }

export interface Reading {
  confidence: number
  classA: boolean
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const wide = () => innerWidth > 860

class Light {
  private readonly canvas = document.createElement('canvas')
  private gl: WebGL2RenderingContext | null = null
  private shader: FieldShader | null = null
  private network = new Network(7)
  private seed = 7
  private host: HTMLElement | null = null
  private dots: HTMLCanvasElement | null = null
  private keepClear: HTMLElement | null = null
  private readonly crops = new Map<HTMLCanvasElement, View>()
  private readonly listeners = new Set<() => void>()
  private status: Status = { phase: 'idle' }
  private frame = 0
  private startedAt = 0
  private onScreen = true
  private booted = false
  private fitted = false
  private readonly angle = [...REST]
  private target = [...REST]

  getStatus = () => this.status

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => void this.listeners.delete(listener)
  }

  /** Waits until the page has loaded and is quiet, so the light never delays the text. */
  start() {
    if (this.booted) return
    this.booted = true
    const boot = () => this.boot()
    const whenIdle = () =>
      'requestIdleCallback' in window ? requestIdleCallback(boot, { timeout: 600 }) : setTimeout(boot, 60)
    if (document.readyState === 'complete') whenIdle()
    else addEventListener('load', whenIdle, { once: true })
  }

  /** Puts the live canvas in the hero. `keepClear` is text the data points must not cross. */
  mount(host: HTMLElement, dots: HTMLCanvasElement, keepClear: HTMLElement) {
    this.host = host
    this.dots = dots
    this.keepClear = keepClear
    host.prepend(this.canvas)
    this.fit()

    let timer = 0
    const resize = new ResizeObserver(() => {
      clearTimeout(timer)
      // The first real size (say, after opening on a project page) is applied at once.
      if (!this.fitted) this.fit()
      else timer = window.setTimeout(() => this.fit(), 120)
    })
    const visibility = new IntersectionObserver(([entry]) => (this.onScreen = entry.isIntersecting))
    resize.observe(host)
    visibility.observe(host)
    return () => {
      clearTimeout(timer)
      resize.disconnect()
      visibility.disconnect()
      this.host = this.dots = this.keepClear = null
      this.onScreen = false
    }
  }

  addCrop(canvas: HTMLCanvasElement, view: View) {
    this.crops.set(canvas, view)
    if (this.shader && this.status.phase === 'trained') this.drawCrops([[canvas, view]])
    return () => void this.crops.delete(canvas)
  }

  retrain() {
    if (this.shader && this.status.phase === 'trained') this.train(++this.seed)
  }

  /** Leans the light toward a point given in canvas fractions, or back to rest. */
  aim(point: { u: number; v: number } | null) {
    if (calm() || !this.shader) return
    this.target = point ? [(point.u - 0.55) * 2.2, (point.v - 0.45) * 2.2] : [...REST]
    if (this.status.phase === 'trained') this.requestFrame()
  }

  /** What the network says at a point, or null where the field has faded out. */
  read(u: number, v: number): Reading | null {
    if (this.status.phase !== 'trained') return null
    const [fx, fy] = this.falloff()
    if (Math.hypot((u - 0.6) / fx, (v - 0.54) / fy) >= 0.72) return null
    const view = this.view()
    const logit = this.network.predict(view[0] + (u - 0.5) * view[2], view[1] + (v - 0.5) * view[3])
    return { confidence: 1 / (1 + Math.exp(-Math.abs(logit))), classA: logit > 0 }
  }

  private boot() {
    this.gl = this.canvas.getContext('webgl2', {
      antialias: false,
      preserveDrawingBuffer: true,
      powerPreference: 'low-power',
    })
    this.canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault()
      cancelAnimationFrame(this.frame)
      this.frame = 0
      this.shader = null
      this.setLit(false)
      this.setStatus({ phase: 'unavailable' })
    })
    this.canvas.addEventListener('webglcontextrestored', () => {
      if (!this.setUp()) return
      this.fit()
      while (this.network.steps < TRAINING_STEPS) this.network.learn()
      this.finish()
    })
    if (this.setUp()) this.train(this.seed)
  }

  private setUp() {
    try {
      if (!this.gl) throw new Error('WebGL2 is not available')
      this.shader = new FieldShader(this.gl, readPalette())
      this.setLit(true)
      return true
    } catch {
      this.setLit(false)
      this.setStatus({ phase: 'unavailable' })
      return false
    }
  }

  private setLit(lit: boolean) {
    document.documentElement.classList.toggle('lit', lit)
  }

  private train(seed: number) {
    this.network = new Network(seed)
    this.fit()
    this.setStatus({ phase: 'training', accuracy: this.network.accuracy })
    if (calm()) return this.trainQuietly()
    this.startedAt = 0
    this.requestFrame()
  }

  /** Reduced motion: train in short slices and only show the result. */
  private trainQuietly = () => {
    if (!this.shader) return
    const until = performance.now() + 8
    while (this.network.steps < TRAINING_STEPS && performance.now() < until) this.network.learn()
    if (this.network.steps < TRAINING_STEPS) setTimeout(this.trainQuietly)
    else this.finish()
  }

  private finish() {
    this.drawCrops([...this.crops])
    this.setStatus({ phase: 'trained', accuracy: this.network.accuracy })
  }

  private requestFrame() {
    this.frame ||= requestAnimationFrame(this.tick)
  }

  private tick = (now: number) => {
    this.frame = 0
    if (!this.shader) return

    if (this.status.phase === 'training') {
      this.startedAt ||= now
      const { network } = this
      const progress = Math.min(1, (now - this.startedAt) / TRAINING_MS)
      const goal = Math.min(TRAINING_STEPS, TRAINING_STEPS * progress ** 2.4 + 1)
      const until = performance.now() + FRAME_BUDGET_MS
      while (network.steps < goal && performance.now() < until) network.learn()
      if (network.steps >= TRAINING_STEPS) return this.finish()
      if (this.onScreen) this.draw()
      if (Math.round(network.accuracy * 100) !== Math.round(this.status.accuracy * 100))
        this.setStatus({ phase: 'training', accuracy: network.accuracy })
      return this.requestFrame()
    }

    const dx = this.target[0] - this.angle[0]
    const dy = this.target[1] - this.angle[1]
    if (Math.abs(dx) + Math.abs(dy) < 0.004) return
    this.angle[0] += dx * 0.09
    this.angle[1] += dy * 0.09
    if (this.onScreen) this.draw()
    this.requestFrame()
  }

  private falloff() {
    return wide() ? [0.6, 0.56] : [0.8, 0.46]
  }

  private view(): View {
    const aspect = this.canvas.width / this.canvas.height
    return aspect > 1 ? [-0.25, 0.05, 3.87 * aspect, 3.87] : [0, 0.1, 4.275, 4.275 / aspect]
  }

  private draw() {
    if (!this.shader || !this.host) return
    this.shader.load(this.network)
    this.shader.draw(this.view(), this.canvas.width, this.canvas.height, this.angle, this.falloff())
  }

  private drawCrops(crops: [HTMLCanvasElement, View][]) {
    if (!this.shader) return
    const { canvas } = this
    const { width, height } = canvas
    canvas.width = CROP_WIDTH
    canvas.height = CROP_HEIGHT
    this.shader.load(this.network)
    for (const [target, view] of crops) {
      const h = Math.round((CROP_WIDTH * target.height) / target.width)
      this.shader.draw(view, CROP_WIDTH, h, REST)
      target
        .getContext('2d')
        ?.drawImage(canvas, 0, CROP_HEIGHT - h, CROP_WIDTH, h, 0, 0, target.width, target.height)
      target.dataset.lit = ''
    }
    canvas.width = width
    canvas.height = height
    this.draw()
  }

  private fit() {
    const box = this.host?.getBoundingClientRect()
    if (!box?.width || !this.shader) return
    // The field is smooth, so it is drawn below screen resolution and scaled up.
    const scale = Math.min(devicePixelRatio || 1, 1.5) * (box.width > 700 ? 0.62 : 0.8)
    const width = Math.round(box.width * scale)
    const height = Math.round(box.height * scale)
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width
      this.canvas.height = height
    }
    this.fitted = true
    this.drawDots(box)
    this.draw()
  }

  /** The training points, drawn once per run and per size. */
  private drawDots(box: DOMRect) {
    const context = this.dots?.getContext('2d')
    if (!this.dots || !context || !this.keepClear) return
    const text = this.keepClear.getBoundingClientRect()
    const styles = getComputedStyle(document.documentElement)
    const colours = [styles.getPropertyValue('--dot-b'), styles.getPropertyValue('--dot-a')]
    const ratio = Math.min(devicePixelRatio || 1, 2)
    const view = this.view()
    const [fx, fy] = this.falloff()
    this.dots.width = box.width * ratio
    this.dots.height = box.height * ratio
    context.scale(ratio, ratio)
    for (let i = 0; i < POINTS; i++) {
      const u = (this.network.x[2 * i] - view[0]) / view[2] + 0.5
      const v = (this.network.x[2 * i + 1] - view[1]) / view[3] + 0.5
      const x = u * box.width
      const y = (1 - v) * box.height
      const alpha = 1 - Math.min(1, Math.max(0, (Math.hypot((u - 0.6) / fx, (v - 0.54) / fy) - 0.42) / 0.5))
      const behindText =
        x + box.left > text.left - 10 && x + box.left < text.right + 10 &&
        y + box.top > text.top - 8 && y + box.top < text.bottom + 8
      if (alpha <= 0.05 || behindText) continue
      context.globalAlpha = alpha * 0.85
      context.fillStyle = colours[this.network.labels[i]]
      context.beginPath()
      context.arc(x, y, 2.1, 0, 7)
      context.fill()
    }
  }

  private setStatus(status: Status) {
    this.status = status
    this.listeners.forEach((listener) => listener())
  }
}

function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement)
  const rgb = (name: string) => {
    const hex = styles.getPropertyValue(name).trim()
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  }
  return { ground: rgb('--bg'), classA: rgb('--a'), classB: rgb('--b') }
}

export const light = new Light()
