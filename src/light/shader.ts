import { HIDDEN, type Network } from './network'

const VERTEX = `#version 300 es
void main() {
  gl_Position = vec4(vec2(gl_VertexID % 2, gl_VertexID / 2) * 4. - 1., 0, 1);
}`

// Evaluates the network and its gradient for every pixel. Colour is the predicted class,
// brightness is confidence, and the gradient gives the surface its relief.
const FRAGMENT = `#version 300 es
precision highp float;
out vec4 color;
uniform vec4 inputX[4], inputY[4], bias1[4], bias2[4], weightsOut[4];
uniform mat4 hidden[16];
uniform float bias3;
uniform vec4 view;
uniform vec2 light, resolution, falloff;
uniform vec3 ground, classA, classB;
uniform bool masked;

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec2 p = view.xy + (uv - .5) * view.zw;

  vec4 h[4], hx[4], hy[4];
  for (int i = 0; i < 4; i++) {
    vec4 t = tanh(inputX[i] * p.x + inputY[i] * p.y + bias1[i]);
    vec4 d = 1. - t * t;
    h[i] = t; hx[i] = d * inputX[i]; hy[i] = d * inputY[i];
  }
  float logit = bias3;
  vec2 slope = vec2(0);
  for (int i = 0; i < 4; i++) {
    vec4 s = bias2[i], sx = vec4(0), sy = vec4(0);
    for (int j = 0; j < 4; j++) {
      mat4 m = hidden[i * 4 + j];
      s += m * h[j]; sx += m * hx[j]; sy += m * hy[j];
    }
    vec4 t = tanh(s), d = 1. - t * t;
    logit += dot(weightsOut[i], t);
    slope += vec2(dot(weightsOut[i], d * sx), dot(weightsOut[i], d * sy));
  }

  float confidence = abs(tanh(logit * .32));
  float height = tanh(logit * .09);
  vec3 normal = normalize(vec3(-slope * .207 * (1. - height * height), 1.));
  vec3 toLight = normalize(vec3(light, .62));
  float diffuse = max(dot(normal, toLight), 0.);
  float shine = pow(max(dot(normal, normalize(toLight + vec3(0, 0, 1))), 0.), 38.);

  vec3 hue = logit > 0. ? classA : classB;
  vec3 k = ground + hue * confidence * (.24 + .92 * pow(diffuse, 1.7))
    + (hue * .8 + .16) * shine * confidence * .5;

  float alpha = masked ? 1. - smoothstep(.42, 1., length((uv - vec2(.60, .54)) / falloff)) : 1.;
  // Fine noise hides banding in the dark gradients.
  k += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .022;
  color = vec4(clamp(k, 0., 1.) * alpha, alpha);
}`

const UNIFORMS = [
  'inputX', 'inputY', 'bias1', 'bias2', 'weightsOut', 'hidden', 'bias3', 'view',
  'light', 'resolution', 'falloff', 'ground', 'classA', 'classB', 'masked',
] as const

export type View = readonly [x: number, y: number, width: number, height: number]
export interface Palette {
  ground: number[]
  classA: number[]
  classB: number[]
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) throw new Error('Could not create a shader')
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
    throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader failed to compile')
  return shader
}

export class FieldShader {
  private readonly gl: WebGL2RenderingContext
  private readonly at: Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>
  private readonly matrices = new Float32Array(HIDDEN * HIDDEN)

  constructor(gl: WebGL2RenderingContext, palette: Palette) {
    this.gl = gl
    const program = gl.createProgram()
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(program) ?? 'Program failed to link')
    gl.useProgram(program)
    gl.bindVertexArray(gl.createVertexArray())
    this.at = Object.fromEntries(
      UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
    ) as typeof this.at
    gl.uniform3fv(this.at.ground, palette.ground)
    gl.uniform3fv(this.at.classA, palette.classA)
    gl.uniform3fv(this.at.classB, palette.classB)
  }

  load(network: Network) {
    const { gl, at, matrices } = this
    const l = network.layers
    // 16x16 weights as sixteen column-major 4x4 blocks.
    for (let i = 0; i < HIDDEN; i++)
      for (let j = 0; j < HIDDEN; j++)
        matrices[((i >> 2) * 4 + (j >> 2)) * 16 + (j & 3) * 4 + (i & 3)] = l.hidden[i * HIDDEN + j]
    gl.uniform4fv(at.inputX, l.inputX)
    gl.uniform4fv(at.inputY, l.inputY)
    gl.uniform4fv(at.bias1, l.bias1)
    gl.uniform4fv(at.bias2, l.bias2)
    gl.uniform4fv(at.weightsOut, l.output)
    gl.uniform1f(at.bias3, l.bias3)
    gl.uniformMatrix4fv(at.hidden, false, matrices)
  }

  /** Draws into the bottom-left `width` by `height` pixels. A falloff fades the edges. */
  draw(view: View, width: number, height: number, light: number[], falloff?: readonly number[]) {
    const { gl, at } = this
    gl.viewport(0, 0, width, height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(at.resolution, width, height)
    gl.uniform4fv(at.view, view)
    gl.uniform2fv(at.light, light)
    gl.uniform1i(at.masked, falloff ? 1 : 0)
    if (falloff) gl.uniform2fv(at.falloff, falloff)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
