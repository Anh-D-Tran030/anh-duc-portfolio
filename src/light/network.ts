/**
 * A small classifier, written out by hand: 2 inputs, two tanh layers of 16 units and
 * one output (337 weights), trained with Adam on two interleaved spirals.
 * The sign of the output is the predicted class. Its size is the confidence.
 */
export const HIDDEN = 16
export const POINTS = 160

const B1 = 2 * HIDDEN
const W2 = B1 + HIDDEN
const B2 = W2 + HIDDEN * HIDDEN
const W3 = B2 + HIDDEN
const B3 = W3 + HIDDEN
const SIZE = B3 + 1

const LEARNING_RATE = 0.011
const WEIGHT_DECAY = 4e-4

/** Seeded generator (mulberry32), so every visitor sees the same first run. */
function random(seed: number) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export class Network {
  steps = 0
  /** Share of the training points on the correct side, from the latest step. */
  accuracy = 0.5
  readonly x = new Float32Array(POINTS * 2)
  readonly labels = new Uint8Array(POINTS)

  private readonly w = new Float32Array(SIZE)
  private readonly grad = new Float32Array(SIZE)
  private readonly m = new Float32Array(SIZE)
  private readonly v = new Float32Array(SIZE)
  private readonly h1 = new Float32Array(HIDDEN)
  private readonly h2 = new Float32Array(HIDDEN)
  private readonly d2 = new Float32Array(HIDDEN)

  constructor(seed: number) {
    const uniform = random(seed)
    const normal = () =>
      Math.sqrt(-2 * Math.log(uniform() + 1e-9)) * Math.cos(2 * Math.PI * uniform())

    for (let i = 0; i < B1; i++) this.w[i] = normal() * 1.1
    for (let i = B1; i < W2; i++) this.w[i] = normal() * 0.6
    for (let i = W2; i < B2; i++) this.w[i] = normal() * 0.3
    for (let i = W3; i < B3; i++) this.w[i] = normal() * 0.3

    for (let i = 0; i < POINTS; i++) {
      const label = i % 2
      const t = 0.14 + 0.86 * (i / POINTS)
      const angle = t * 5.1 + label * Math.PI + 0.5
      this.x[2 * i] = Math.cos(angle) * t * 1.9 + normal() * 0.05
      this.x[2 * i + 1] = Math.sin(angle) * t * 1.9 + normal() * 0.05
      this.labels[i] = label
    }
  }

  /** Views into the weights, in the layout the shader expects. */
  get layers() {
    const { w } = this
    return {
      inputX: w.subarray(0, HIDDEN),
      inputY: w.subarray(HIDDEN, B1),
      bias1: w.subarray(B1, W2),
      hidden: w.subarray(W2, B2),
      bias2: w.subarray(B2, W3),
      output: w.subarray(W3, B3),
      bias3: w[B3],
    }
  }

  /** The logit at one point. Leaves both hidden activations in place for `learn`. */
  predict(x: number, y: number) {
    const { w, h1, h2 } = this
    for (let i = 0; i < HIDDEN; i++) h1[i] = Math.tanh(w[i] * x + w[HIDDEN + i] * y + w[B1 + i])
    let logit = w[B3]
    for (let i = 0; i < HIDDEN; i++) {
      let sum = w[B2 + i]
      const row = W2 + i * HIDDEN
      for (let j = 0; j < HIDDEN; j++) sum += w[row + j] * h1[j]
      h2[i] = Math.tanh(sum)
      logit += w[W3 + i] * h2[i]
    }
    return logit
  }

  /** One full-batch step: binary cross-entropy, backpropagation, Adam. */
  learn() {
    const { w, grad, m, v, h1, h2, d2, x, labels } = this
    grad.fill(0)
    let correct = 0

    for (let n = 0; n < POINTS; n++) {
      const px = x[2 * n]
      const py = x[2 * n + 1]
      const logit = this.predict(px, py)
      if (logit > 0 === labels[n] > 0) correct++
      const error = (1 / (1 + Math.exp(-logit)) - labels[n]) / POINTS

      grad[B3] += error
      for (let i = 0; i < HIDDEN; i++) {
        grad[W3 + i] += error * h2[i]
        const d = error * w[W3 + i] * (1 - h2[i] * h2[i])
        d2[i] = d
        grad[B2 + i] += d
        const row = W2 + i * HIDDEN
        for (let j = 0; j < HIDDEN; j++) grad[row + j] += d * h1[j]
      }
      for (let j = 0; j < HIDDEN; j++) {
        let d = 0
        for (let i = 0; i < HIDDEN; i++) d += d2[i] * w[W2 + i * HIDDEN + j]
        d *= 1 - h1[j] * h1[j]
        grad[j] += d * px
        grad[HIDDEN + j] += d * py
        grad[B1 + j] += d
      }
    }

    this.accuracy = correct / POINTS
    this.steps++
    const rate = (LEARNING_RATE * Math.sqrt(1 - 0.999 ** this.steps)) / (1 - 0.9 ** this.steps)
    for (let i = 0; i < SIZE; i++) {
      const g = grad[i] + WEIGHT_DECAY * w[i]
      m[i] = 0.9 * m[i] + 0.1 * g
      v[i] = 0.999 * v[i] + 0.001 * g * g
      w[i] -= (rate * m[i]) / (Math.sqrt(v[i]) + 1e-8)
    }
  }
}
