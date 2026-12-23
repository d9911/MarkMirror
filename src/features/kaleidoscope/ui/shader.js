export const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

export const FRAGMENT = `
precision highp float;

uniform vec2 u_size;
uniform vec2 u_center;   // where the mirrors meet, in parts of the height
uniform float u_chamber; // how far the glass has moved
uniform float u_dark;
uniform float u_glass[5]; // shares of the colours, added up
uniform vec3 u_colors[5];

const float HALF_SECTOR = 0.5235988; // 30 degrees: twelve mirrored sectors

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

vec3 pick(float value) {
  if (value < u_glass[0]) return u_colors[0];
  if (value < u_glass[1]) return u_colors[1];
  if (value < u_glass[2]) return u_colors[2];
  if (value < u_glass[3]) return u_colors[3];
  return u_colors[4];
}

void main() {
  vec2 p = gl_FragCoord.xy / u_size.y - u_center;
  p.x = abs(p.x);
  float radius = length(p);
  float angle = atan(p.x, p.y);
  angle = abs(mod(angle + HALF_SECTOR, 2.0 * HALF_SECTOR) - HALF_SECTOR);
  vec2 q = radius * vec2(sin(angle), cos(angle)) * 7.0;
  q += vec2(u_chamber * 0.16, u_chamber * 0.11);

  // Shards: every pixel belongs to the nearest seed, the seeds slide as the chamber turns.
  vec2 cell = floor(q);
  vec2 inside = fract(q);
  float nearest = 9.0;
  vec2 id = vec2(0.0);
  vec2 toNearest = vec2(0.0);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 step = vec2(float(x), float(y));
      vec2 seed = step + 0.5 + 0.42 * sin(u_chamber * 0.7 + 6.2831 * hash(cell + step)) - inside;
      float away = dot(seed, seed);
      if (away < nearest) {
        nearest = away;
        id = cell + step;
        toNearest = seed;
      }
    }
  }
  float edge = 9.0;
  for (int y = -2; y <= 2; y++) {
    for (int x = -2; x <= 2; x++) {
      vec2 step = vec2(float(x), float(y));
      vec2 seed = step + 0.5 + 0.42 * sin(u_chamber * 0.7 + 6.2831 * hash(cell + step)) - inside;
      vec2 across = seed - toNearest;
      if (dot(across, across) > 0.0001) edge = min(edge, dot(0.5 * (toNearest + seed), normalize(across)));
    }
  }

  vec2 random = hash(id + 7.0);
  vec3 color = pick(random.x);
  // One side of a shard is lit, the other is in the shade.
  float facet = 0.5 + 0.5 * dot(normalize(toNearest + 0.0001), vec2(0.6, 0.8));
  float light = 0.62 + 0.3 * random.y + 0.26 * facet;
  float line = smoothstep(0.015, 0.05, edge);
  float shine = smoothstep(0.13, 0.06, edge) * line * 0.35;

  vec3 dark = mix(vec3(0.05, 0.03, 0.10), color * light * 0.6 + shine * 0.35, line);
  vec3 bright = mix(vec3(1.0), mix(color, vec3(1.0), 0.42 + 0.22 * facet) * (0.93 + 0.07 * random.y), line);
  vec3 result = mix(bright, dark, u_dark);

  // The glass melts into the page at the lower edge.
  float alpha = smoothstep(0.0, 0.38, gl_FragCoord.y / u_size.y);
  gl_FragColor = vec4(result * alpha, alpha);
}`;
