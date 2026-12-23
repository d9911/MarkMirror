import { FRAGMENT, VERTEX } from './shader.js';

const FRAME_MS = 1000 / 24;
const LATE_MS = 20;
const LATE_FRAMES = 12;
const DRIFT = 0.05; // turns of the chamber by itself, units per second
const KICK = 0.22; // a change of the text turns it a little more
const EASE = 0.12; // part of the way to the target in one frame
const GLASS = ['--glass-ruby', '--glass-amber', '--glass-leaf', '--glass-sky', '--glass-violet'];

function createProgram(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  if (!gl.isContextLost()) console.error('Kaleidoscope is off:', gl.getProgramInfoLog(program));
  return null;
}

/** Glass behind the first screen. The shares of its colours are the shares of elements in the document. */
export function createKaleidoscope() {
  const canvas = document.querySelector('[data-kaleidoscope]');
  const axis = document.querySelector('[data-mirror-axis]');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  const off = { turn() {}, setTheme() {} };
  if (!gl) return off;

  let uniforms;
  let ratio = Math.min(devicePixelRatio, 2) * 0.75;
  let shares = GLASS.map(() => 1 / GLASS.length);
  let targetShares = shares;
  let chamber = 3;
  let targetChamber = chamber;
  let isDark = true;
  let isVisible = true;
  let frame = 0;
  let lastDraw = 0;
  let lateFrames = 0;

  function setUp() {
    const program = createProgram(gl);
    if (!program) return false;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(
      ['size', 'center', 'chamber', 'dark', 'glass', 'colors'].map((name) => [name, gl.getUniformLocation(program, `u_${name}`)]),
    );
    const style = getComputedStyle(document.documentElement);
    const colors = GLASS.flatMap((name) => {
      const value = parseInt(style.getPropertyValue(name).trim().slice(1), 16);
      return [value >> 16, (value >> 8) & 255, value & 255].map((channel) => channel / 255);
    });
    gl.uniform3fv(uniforms.colors, colors);
    return true;
  }

  function resize() {
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms.size, canvas.width, canvas.height);
    // The mirrors meet on the axis of the word.
    const box = canvas.getBoundingClientRect();
    const place = axis.getBoundingClientRect();
    const y = (box.bottom - place.top - place.height / 2) / box.height;
    gl.uniform2f(uniforms.center, box.width / box.height / 2, y);
  }

  function draw() {
    if (gl.isContextLost()) return;
    let sum = 0;
    gl.uniform1fv(
      uniforms.glass,
      shares.map((share) => (sum += share)),
    );
    gl.uniform1f(uniforms.chamber, chamber);
    gl.uniform1f(uniforms.dark, isDark ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /** A weak device cannot keep the pace, so it gets fewer pixels. */
  function watchPace(late) {
    lateFrames = late > LATE_MS ? lateFrames + 1 : 0;
    if (lateFrames < LATE_FRAMES || ratio <= 0.4) return;
    lateFrames = 0;
    ratio = Math.max(0.4, ratio / 2);
    resize();
  }

  function loop(now) {
    frame = requestAnimationFrame(loop);
    const passed = now - lastDraw;
    if (passed < FRAME_MS - 2) return;
    if (passed < 1000) watchPace(passed - FRAME_MS);
    lastDraw = now;
    targetChamber += (DRIFT * Math.min(passed, 100)) / 1000;
    chamber += (targetChamber - chamber) * EASE;
    shares = shares.map((share, i) => share + (targetShares[i] - share) * EASE);
    draw();
  }

  function update() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!isVisible || document.hidden) return;
    if (still.matches) draw();
    else frame = requestAnimationFrame(loop);
  }

  const drawStill = () => frame || draw();

  if (!setUp()) return off;
  resize();
  update();

  new ResizeObserver(() => {
    resize();
    drawStill();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    update();
  }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  still.addEventListener('change', update);
  canvas.addEventListener('webglcontextlost', (event) => event.preventDefault());
  canvas.addEventListener('webglcontextrestored', () => {
    setUp();
    resize();
    update();
  });

  return {
    /** Takes new shares of the five colours and turns the chamber a little. */
    turn(next) {
      targetShares = next;
      targetChamber += KICK;
      if (still.matches) {
        shares = next;
        drawStill();
      }
    },
    setTheme(theme) {
      isDark = theme === 'dark';
      drawStill();
    },
  };
}
