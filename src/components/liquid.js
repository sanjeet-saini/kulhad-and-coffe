// The thick liquid that pours over the hero. Two renderers with one interface:
//   draw(front, back, time, colours)  front / back = how far the lower / upper edge has fallen (0 to 1)
//   clear()

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`

const FRAG = `
precision highp float;
uniform vec2 res; uniform float front, back, time;
uniform vec3 dark, mid, light;

float hash(float n){ return fract(sin(n * 127.1) * 43758.5453); }
float noise1(float x){ float i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(hash(i), hash(i+1.), f); }
float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash2(i), hash2(i+vec2(1,0)), f.x), mix(hash2(i+vec2(0,1)), hash2(i+vec2(1,1)), f.x), f.y);
}
float smin(float a, float b, float k){ float h = max(k - abs(a-b), 0.) / k; return min(a,b) - h*h*k*.25; }

// Distance from the liquid, negative inside. y runs down from the top, 1 = screen height.
float shape(vec2 p){
  float slow = noise1(p.x*1.7 + 3.), lump = noise1(p.x*4.3 + 11. + time*.15);
  float drip = pow(noise1(p.x*6.5 + 40.), 3.);
  float edge = front*1.75 - .42 + slow*.16 + lump*.09 + drip*.30*smoothstep(.02, .35, front);
  float d = (p.y - edge) * .62;
  // drops that run ahead of the edge
  for (int i = 0; i < 6; i++) {
    float f = float(i), s = hash(f + 5.);
    float x = (f + .2 + .6*hash(f+1.)) / 6. * res.x / res.y;
    float y = front*(1.9 + s*.5) - .38 + s*.12;
    vec2 q = p - vec2(x, y); q.y *= .72;
    d = smin(d, length(q) - (.013 + .02*hash(f+9.)), .07);
  }
  float top = back*1.7 - .38 + slow*.12 + noise1(p.x*3.1 + 70.)*.16;
  return max(d, (top - p.y) * .7);
}

float height(vec2 p, float d){
  float R = .085, t = clamp(-d / R, 0., 1.);
  float h = R * sqrt(max(1. - (1.-t)*(1.-t), 0.));
  // folds of syrup, stretched along the fall and bent by a slow warp
  vec2 q = vec2(p.x*3.4, p.y*1.25 - front*1.9);
  q += .9*vec2(noise2(q*.8 + time*.12), noise2(q*.7 + 20.));
  float fold = noise2(q);
  fold = 1. - abs(fold*2. - 1.);
  return h + t * (.085*fold*fold + .05*noise2(q*.6 + 5.));
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res.y;
  float d = shape(p), px = 1.5 / res.y;
  float a = smoothstep(px, -px, d);
  float shadow = .30 * smoothstep(.055, 0., shape(p - vec2(0., .02))) * step(back, .02);
  if (a <= 0.) { gl_FragColor = vec4(0., 0., 0., shadow); return; }

  float e = .004;
  float h  = height(p, d);
  float hx = height(p + vec2(e,0), shape(p + vec2(e,0)));
  float hy = height(p + vec2(0,e), shape(p + vec2(0,e)));
  vec3 n = normalize(vec3((h-hx)/e, (h-hy)/e, 1.1));

  vec3 L = normalize(vec3(-.45, -.70, .80));
  float diff = clamp(dot(n, L)*.5 + .5, 0., 1.);
  vec3 H = normalize(L + vec3(0,0,1));
  float spec = pow(max(dot(n, H), 0.), 110.);
  float sheen = pow(max(dot(n, normalize(vec3(.42, -.38, .82))), 0.), 26.);  // soft window reflection
  float bounce = smoothstep(.55, .95, n.y) * smoothstep(-.03, 0., d);         // light caught by the lower lip

  vec3 c = mix(dark, mid, smoothstep(.38, .80, diff));
  c = mix(c, light, smoothstep(.86, 1., diff)*.55 + sheen*.28 + bounce*.55);
  c += spec * .8;
  gl_FragColor = vec4(mix(vec3(0.), min(c, 1.), a), max(a, shadow));
}`

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)

export function webglLiquid(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!gl) return null
  const prog = gl.createProgram()
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, src); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null }
    gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p')
  const at = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
  const u = Object.fromEntries(['res', 'front', 'back', 'time', 'dark', 'mid', 'light'].map((k) => [k, gl.getUniformLocation(prog, k)]))

  return {
    lost: () => gl.isContextLost(),
    draw(front, back, time, colours) {
      // Liquid is soft, so cap the pixels: this keeps phones at 60fps
      const scale = Math.min(1, devicePixelRatio, 1280 / Math.max(canvas.clientWidth, canvas.clientHeight))
      const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale)
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
      gl.viewport(0, 0, w, h)
      gl.uniform2f(u.res, w, h)
      gl.uniform1f(u.front, front); gl.uniform1f(u.back, back); gl.uniform1f(u.time, time)
      gl.uniform3fv(u.dark, rgb(colours[0])); gl.uniform3fv(u.mid, rgb(colours[1])); gl.uniform3fv(u.light, rgb(colours[2]))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    clear() { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT) },
  }
}

/** Fallback without WebGL: one SVG path with a wavy, dripping edge and a glossy line. */
export function svgLiquid(svg) {
  const [body, gloss] = svg.querySelectorAll('path')
  const stops = svg.querySelectorAll('stop')
  const N = 14
  const len = [0.2, 0.9, 0.3, 0.55, 0.1, 1, 0.35, 0.7, 0.15, 0.6, 0.95, 0.25, 0.75, 0.3, 0.5]
  const curve = (pts) => pts.slice(1).map(([x, y], i) => {
    const [px, py] = pts[i], m = (px + x) / 2
    return `C${m} ${py} ${m} ${y} ${x} ${y}`
  }).join('')
  return {
    lost: () => false,
    draw(front, back, time, colours) {
      stops.forEach((s, i) => s.setAttribute('stop-color', colours[[1, 2, 1, 0][i]]))
      const low = len.map((l, i) => [(i / N) * 100, front * 150 - 32 + l * 26 * Math.min(1, front * 3) + Math.sin(time * 2 + i) * 1.5])
      const top = len.map((l, i) => [(i / N) * 100, back * 150 - 40 + l * 18]).reverse()
      const edge = curve(low)
      body.setAttribute('d', `M0 ${low[0][1]}${edge}L100 ${top[0][1]}${curve(top)}Z`)
      const up = low.map(([x, y]) => [x, y - 4])
      gloss.setAttribute('d', `M0 ${up[0][1]}${curve(up)}`)
    },
    clear() { body.setAttribute('d', ''); gloss.setAttribute('d', '') },
  }
}
