// PBR 텍스처: 이미지 파일 없이 계산으로 만드는 색(albedo) / 요철(normal) / 거칠기(roughness) 지도
// 각 레시피는 텍스처 위의 한 점(u, v: 0~1)의 색, 높이, 거칠기를 정하고, 요철 지도는 높이 차이로 계산함
import { DataTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RepeatWrapping, SRGBColorSpace } from '../vendor/three.bundle.js';

const hash = (x, y, seed) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const step = (a, b, v) => smooth(clamp((v - a) / (b - a)));

// 이어 붙여도 경계가 보이지 않는 노이즈 (cx, cy: 가로/세로 칸 수)
function noise(u, v, cx, cy, seed = 1) {
  const x = u * cx;
  const y = v * cy;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = smooth(x - x0);
  const fy = smooth(y - y0);
  const at = (i, j) => hash(((x0 + i) % cx + cx) % cx, ((y0 + j) % cy + cy) % cy, seed);
  const top = at(0, 0) + (at(1, 0) - at(0, 0)) * fx;
  const bottom = at(0, 1) + (at(1, 1) - at(0, 1)) * fx;
  return top + (bottom - top) * fy;
}
const fbm = (u, v, cx, cy, seed) =>
  noise(u, v, cx, cy, seed) * 0.55 + noise(u, v, cx * 2, cy * 2, seed + 1) * 0.3 + noise(u, v, cx * 4, cy * 4, seed + 2) * 0.15;

const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const shade = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

// 널빤지: rows줄, 한 줄에 perRow장. 줄마다 이음매가 어긋남
function planks({ light, dark, gap, rows, perRow, grain = 1, rough = 0.45 }) {
  const A = hex(light);
  const B = hex(dark);
  const G = hex(gap);
  return (u, v) => {
    const row = Math.floor(v * rows);
    const fy = v * rows - row;
    const x = u * perRow + hash(row, 3, 7);
    const plank = ((Math.floor(x) % perRow) + perRow) % perRow;
    const fx = x - Math.floor(x);
    const tone = hash(plank, row, 11);
    const wave = noise(u, v, 6, rows * 3, 21) * 0.25;
    const lines = noise((u + tone) % 1, (v + wave * 0.04 + 1) % 1, 8, rows * 14, 31);
    const edge = Math.min(fy, 1 - fy) / 0.045;
    const end = Math.min(fx, 1 - fx) * (rows / perRow) / 0.045;
    const inside = step(0, 1, Math.min(edge, end));
    const wood = shade(mix(A, B, clamp(lines * 0.55 * grain + tone * 0.4)), 0.97 + tone * 0.06);
    return [mix(G, wood, inside), inside * 0.8 + lines * 0.12 * grain, rough + lines * 0.18 + (1 - inside) * 0.3];
  };
}

// 네모 타일: n x n칸
function tiles({ colors, grout, n, bevel = 0.05, rough = 0.18, speckle = 0 }) {
  const C = colors.map(hex);
  const G = hex(grout);
  return (u, v) => {
    const cx = Math.floor(u * n);
    const cy = Math.floor(v * n);
    const fx = u * n - cx;
    const fy = v * n - cy;
    const inside = step(0.012, bevel, Math.min(fx, 1 - fx, fy, 1 - fy));
    const base = C[(cx + cy) % C.length];
    const cloud = fbm(u, v, 8, 8, 5);
    const dot = speckle ? step(0.72, 0.8, noise(u, v, 90, 90, 9)) * speckle : 0;
    const color = shade(base, 0.965 + cloud * 0.05 + hash(cx, cy, 3) * 0.025 - dot * 0.16);
    return [mix(G, color, inside), inside, rough + cloud * 0.08 + (1 - inside) * 0.6];
  };
}

// 벽돌 / 보도블록
function bricks({ colors, grout, rows, perRow, rough = 0.8 }) {
  const C = colors.map(hex);
  const G = hex(grout);
  return (u, v) => {
    const row = Math.floor(v * rows);
    const x = u * perRow + (row % 2) * 0.5;
    const col = Math.floor(x) % perRow;
    const fx = x - Math.floor(x);
    const fy = v * rows - row;
    const aspect = rows / perRow;
    const inside = step(0.03, 0.11, Math.min(Math.min(fx, 1 - fx) * aspect, Math.min(fy, 1 - fy)));
    const grit = fbm(u, v, 32, 32, 13);
    const color = shade(C[Math.floor(hash(col, row, 5) * C.length)], 0.9 + grit * 0.18);
    return [mix(G, color, inside), inside * 0.9 + grit * 0.2, rough + grit * 0.15];
  };
}

function plaster(color, bump = 0.25, rough = 0.85) {
  const C = hex(color);
  return (u, v) => {
    const n = fbm(u, v, 24, 24, 17);
    return [shade(C, 0.97 + n * 0.05), n * bump, rough];
  };
}

const RECIPES = {
  woodFloor: { size: 512, bump: 2.2, paint: planks({ light: '#ead6b2', dark: '#d0ae80', gap: '#94714a', rows: 8, perRow: 2, rough: 0.4 }) },
  gymFloor: { size: 512, bump: 1.4, paint: planks({ light: '#e6c294', dark: '#cc9c64', gap: '#966840', rows: 10, perRow: 2, rough: 0.2 }) },
  stageFloor: { size: 512, bump: 1.8, paint: planks({ light: '#b08a68', dark: '#8c6547', gap: '#543824', rows: 8, perRow: 2, rough: 0.28 }) },
  wood: { size: 256, bump: 1.2, paint: planks({ light: '#dfbd8e', dark: '#c0935e', gap: '#caa070', rows: 1, perRow: 1, grain: 1.2, rough: 0.42 }) },
  kitchenTile: { size: 512, bump: 2.4, paint: tiles({ colors: ['#f6faf8', '#dcebe6'], grout: '#b9cbc6', n: 4 }) },
  wallTile: { size: 256, bump: 2.4, paint: tiles({ colors: ['#f3faf7'], grout: '#c4d8d2', n: 6 }) },
  hallFloor: { size: 512, bump: 1.2, paint: tiles({ colors: ['#eef0e6'], grout: '#c9cfbf', n: 4, bevel: 0.03, rough: 0.14, speckle: 1 }) },
  paving: { size: 512, bump: 3.2, paint: bricks({ colors: ['#e8dcc6', '#dccbb0', '#ecd0ba', '#f0e6d4'], grout: '#b3a488', rows: 8, perRow: 4 }) },
  brick: { size: 512, bump: 3, paint: bricks({ colors: ['#e2a27a', '#d99470', '#e8b08a'], grout: '#f3e2cc', rows: 12, perRow: 4 }) },
  plaster: { size: 256, bump: 1.4, paint: plaster('#fff6e3') },
  concrete: { size: 256, bump: 2.6, paint: plaster('#d3d8db', 0.6, 0.9) },
  soil: {
    size: 512,
    bump: 3.5,
    paint: (u, v) => {
      const n = fbm(u, v, 12, 12, 23);
      const fine = noise(u, v, 90, 90, 29);
      return [mix(hex('#7fb456'), hex('#a5cf76'), clamp(n * 0.8 + fine * 0.3)), n * 0.4 + fine * 0.6, 0.95];
    },
  },
  fabric: {
    size: 256,
    bump: 1.6,
    paint: (u, v) => {
      const weave = Math.sin(u * Math.PI * 128) * Math.sin(v * Math.PI * 128);
      return [shade([255, 255, 255], 0.95 + weave * 0.05), weave * 0.5 + 0.5, 0.92];
    },
  },
  water: { // 잔물결 (요철만 사용)
    size: 512,
    bump: 5,
    paint: (u, v) => [[255, 255, 255], fbm(u, v, 8, 16, 51) + noise(u, v, 24, 48, 57) * 0.25, 0.1],
  },
  brushed: { // 스테인리스
    size: 256,
    bump: 0.5,
    paint: (u, v) => {
      const n = noise(u, v, 4, 128, 41);
      return [shade([226, 232, 236], 0.94 + n * 0.08), n, 0.26 + n * 0.16];
    },
  },
};

function toTexture(data, size, colorSpace) {
  const texture = new DataTexture(data, size, size);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.colorSpace = colorSpace;
  texture.needsUpdate = true;
  return texture;
}

const cache = new Map();

// { map, normalMap, roughnessMap }: 재질에 그대로 넣어 쓸 수 있음. 한 번 만든 것은 다시 씀
export function pbrTextures(name) {
  if (cache.has(name)) return cache.get(name);

  const { size, bump, paint } = RECIPES[name];
  const color = new Uint8Array(size * size * 4);
  const rough = new Uint8Array(size * size * 4);
  const normal = new Uint8Array(size * size * 4);
  const height = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const [rgb, h, r] = paint(x / size, y / size);
      color[i * 4] = clamp(rgb[0], 0, 255);
      color[i * 4 + 1] = clamp(rgb[1], 0, 255);
      color[i * 4 + 2] = clamp(rgb[2], 0, 255);
      color[i * 4 + 3] = 255;
      rough[i * 4 + 1] = clamp(r) * 255; // three.js는 초록 채널을 거칠기로 읽음
      rough[i * 4 + 3] = 255;
      height[i] = h;
    }
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const at = (dx, dy) => height[((y + dy + size) % size) * size + ((x + dx + size) % size)];
      const nx = (at(-1, 0) - at(1, 0)) * bump;
      const ny = (at(0, -1) - at(0, 1)) * bump;
      const length = Math.hypot(nx, ny, 1);
      const i = (y * size + x) * 4;
      normal[i] = (nx / length * 0.5 + 0.5) * 255;
      normal[i + 1] = (ny / length * 0.5 + 0.5) * 255;
      normal[i + 2] = (1 / length * 0.5 + 0.5) * 255;
      normal[i + 3] = 255;
    }
  }

  const result = {
    map: toTexture(color, size, SRGBColorSpace),
    normalMap: toTexture(normal, size, NoColorSpace),
    roughnessMap: toTexture(rough, size, NoColorSpace),
  };
  cache.set(name, result);
  return result;
}

export const textureNames = Object.keys(RECIPES);
