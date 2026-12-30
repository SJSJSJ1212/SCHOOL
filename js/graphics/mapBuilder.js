// 맵 데이터(타일 글자)를 3D 모형으로 바꿈. 타일 글자의 뜻은 data/tiles.js, 맵별 분위기는 data/mapThemes.js
import { Group, Mesh, PlaneGeometry } from '../vendor/three.bundle.js';
import { material } from './materials.js';
import {
  InstanceBatch, awningGeometry, box, bushGeometry, curtainGeometry, cylinder, grassGeometry, lidGeometry, pennantGeometry, pillarGeometry,
  plane, planterFlower, plateGeometry, potGeometry, sphere, torus, worldUv,
} from './meshes.js';
import { DEPTH, STAGE_HEIGHT, TILE, TILE_DEPTH } from './space.js';

const FLOORS = { wood: 'woodFloor', gym: 'gymFloor', tile: 'kitchenTile', hall: 'hallFloor', yard: 'soil', promenade: 'paving' };
const WALL_TOP = 150; // 위쪽 벽의 높이

// 자리마다 늘 같은 무작위 수 (0~1)
function random(a, b, c = 0) {
  let h = Math.imul(a + 17, 374761393) ^ Math.imul(b + 31, 668265263) ^ Math.imul(c + 7, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const choose = (list, r) => list[Math.floor(r * list.length)];

// 같은 글자가 이어진 직사각형 묶음을 찾음 -> [{ col, row, cols, rows }]
function findBlocks(tiles, char) {
  const used = new Set();
  const free = (col, row) => tiles[row]?.[col] === char && !used.has(`${col},${row}`);
  const blocks = [];
  tiles.forEach((line, row) => [...line].forEach((_, col) => {
    if (!free(col, row)) return;
    let cols = 1;
    while (free(col + cols, row)) cols += 1;
    let rows = 1;
    while (Array.from({ length: cols }, (_, i) => free(col + i, row + rows)).every(Boolean)) rows += 1;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) used.add(`${col + c},${row + r}`);
    blocks.push({ col, row, cols, rows });
  }));
  return blocks;
}

// 묶음의 3D 중심과 크기
const area = ({ col, row, cols, rows }) => ({
  x: (col + cols / 2) * TILE,
  z: (row + rows / 2) * TILE_DEPTH,
  w: cols * TILE,
  d: rows * TILE_DEPTH,
  left: col * TILE,
  front: (row + rows) * TILE_DEPTH,
  back: row * TILE_DEPTH,
});

// 묶음의 칸마다 실행: (칸의 중심 x, z, col, row)
function eachTile({ col, row, cols, rows }, run) {
  for (let r = row; r < row + rows; r++) {
    for (let c = col; c < col + cols; c++) run((c + 0.5) * TILE, (r + 0.5) * TILE_DEPTH, c, r);
  }
}

// ===== '#' 타일 =====
const blockBuilders = {
  // 윗줄은 책상, 아랫줄은 의자
  desks(batch, block) {
    eachTile(block, (x, z, col, row) => {
      if ((row - block.row) % 2 === 0) desk(batch, x, z, col, row);
      else chair(batch, x, z - 4);
    });
  },
  table(batch, block) {
    const { x, z, w, d } = area(block);
    batch.add(box(w - 2, 5, d - 4, 2), 'wood', { x, y: 56, z });
    batch.add(box(w - 10, 52, d - 14, 2), 'wood', { x, y: 27, z, color: '#e0bd92' });
    for (let i = 0; i < block.cols; i++) {
      const cx = (block.col + i + 0.5) * TILE;
      batch.add(box(24, 38, 2, 1), 'wood', { x: cx, y: 28, z: z + d / 2 - 6, color: '#f6e2c4' });
    }
    batch.add(box(18, 1.2, 24, 0.5), 'matte', { x: x - 10, y: 59, z, ry: 0.1, color: '#fdfdf8' }); // 서류와 펜
    batch.add(cylinder(0.7, 16), 'paint', { x: x + 6, y: 59.4, z, rx: Math.PI / 2, rz: 0.3, color: '#2f5fb8' });
  },
  counter(batch, block) {
    const { x, z, w, d, front } = area(block);
    batch.add(box(w - 4, 54, d - 6, 2), 'paint', { x, y: 29, z, color: '#9fd3c7' });
    batch.add(box(w - 8, 5, d - 12, 1), 'matte', { x, y: 2, z, color: '#5d6b70' });
    batch.add(box(w, 4.5, d, 1.8), 'steel', { x, y: 58, z });
    for (let i = 0; i < block.cols; i++) {
      const cx = (block.col + i + 0.5) * TILE;
      batch.add(box(27, 42, 2.4, 1.2), 'paint', { x: cx, y: 30, z: front - 2.6, color: '#b9e3d9' });
      batch.add(box(12, 1.8, 1.8, 0.8), 'metal', { x: cx, y: 46, z: front - 0.6 });
    }
    eachTile(block, (tx, tz, col, row) => {
      if (row === block.row) kitchenItem(batch, tx, 60.3, tz, col, row);
    });
  },
  lockers(batch, block) {
    const { x, z, w, d, front } = area(block);
    batch.add(box(w - 2, 74, d - 4, 2), 'paint', { x, y: 38, z, color: '#a9d2e8' });
    batch.add(box(w, 4, d - 1, 1.5), 'wood', { x, y: 76, z });
    for (let i = 0; i < block.cols * 2; i++) {
      const cx = block.col * TILE + (i + 0.5) * 16;
      for (const y of [20, 54]) {
        batch.add(box(13.6, 31, 2.4, 1), 'paint', { x: cx, y, z: front - 1.6, color: choose(['#7fb9d8', '#8cc4df', '#97cde6'], random(i, y, block.col)) });
        batch.add(sphere(1.1), 'metal', { x: cx + 4.4, y, z: front });
        for (const dy of [8, 11]) batch.add(box(7, 0.9, 0.8, 0.3), 'matte', { x: cx, y: y + dy, z: front - 0.3, color: '#4f87a5' });
      }
    }
    if (block.cols > 3) { // 위에 놓인 화분
      for (let i = 1; i < block.cols; i += 3) pottedPlant(batch, block.col * TILE + i * TILE, 78, z);
    }
  },
  pillar(batch, block) {
    const { x, z, front } = area(block);
    batch.add(pillarGeometry(), 'plaster', { x, y: 0, z: front - 18 });
    if (block.rows > 1) pottedPlant(batch, x, 0, z - TILE_DEPTH / 2, 1.7);
  },
  hedge(batch, block) {
    const { x, z, w, d } = area(block);
    batch.add(box(w, 20, d, 2.5), 'brick', { x, y: 10, z });
    batch.add(box(w + 1, 3, d + 1, 1.4), 'concrete', { x, y: 20, z });
    batch.add(box(w - 6, 3, d - 6, 1.4), 'matte', { x, y: 21, z, color: '#4f7f3c' });
    eachTile(block, (tx, tz, col, row) => {
      for (let i = 0; i < 5; i++) {
        const [a, b, c] = [random(col, row, i), random(col, row, i + 20), random(col, row, i + 40)];
        batch.add(bushGeometry(), 'leaf', {
          x: tx + (a - 0.5) * 22, y: 27 + b * 7, z: tz + (c - 0.5) * 24, ry: a * 6, s: 10 + b * 3.5,
          color: choose(['#4c9c44', '#5bae4d', '#6dbd58', '#7fcb66'], c),
        });
      }
      for (let i = 0; i < 4; i++) {
        batch.add(planterFlower(), 'matte', {
          x: tx + (random(col, row, i + 60) - 0.5) * 24, y: 42 + random(col, row, i + 70) * 3, z: tz + (random(row, col, i + 60) - 0.3) * 24,
          rx: 0.5, ry: i, s: 1.1, color: choose(['#ff8fb0', '#ffffff', '#ffd95a', '#ff9d6b'], random(col, row, i + 80)),
        });
      }
    });
  },
  wall(batch, block) {
    const { x, z, w, d } = area(block);
    batch.add(box(w, 46, d - 8, 1.5), 'wood', { x, y: 23, z });
    batch.add(box(w + 2, 4, d - 4, 1.5), 'wood', { x, y: 47, z, color: '#d8b48a' });
    for (let i = 0; i < block.cols; i++) batch.add(box(26, 32, 2, 1), 'wood', { x: (block.col + i + 0.5) * TILE, y: 23, z: z + d / 2 - 4, color: '#f3ddbd' });
  },
};

function desk(batch, x, z, col, row) {
  batch.add(box(28, 3, 27, 1.4), 'wood', { x, y: 50, z });
  batch.add(box(25, 7, 23, 1.2), 'metal', { x, y: 45, z });
  for (const dx of [-12, 12]) {
    for (const dz of [-11, 11]) {
      batch.add(cylinder(1.1, 44), 'metal', { x: x + dx, y: 22, z: z + dz });
      batch.add(cylinder(1.7, 2), 'matte', { x: x + dx, y: 1, z: z + dz, color: '#4a4f58' });
    }
    batch.add(cylinder(0.9, 22), 'metal', { x: x + dx, y: 9, z, rx: Math.PI / 2 });
  }
  const r = random(col, row);
  if (r < 0.4) { // 책과 연필
    batch.add(box(11, 2.4, 14, 0.7), 'paint', { x: x - 5, y: 52.8, z, ry: (r - 0.2) * 0.8, color: choose(['#4d8fd6', '#e2685f', '#58b07c', '#f0b13f'], random(row, col)) });
    batch.add(box(10, 1.6, 13, 0.4), 'matte', { x: x - 5, y: 54.6, z, ry: (r - 0.2) * 0.8 + 0.15, color: '#fffdf4' });
    batch.add(cylinder(0.6, 12), 'paint', { x: x + 7, y: 52.2, z, rx: Math.PI / 2, rz: 0.2, color: '#f2b32e' });
  } else if (r < 0.7) { // 펼친 책
    for (const side of [-1, 1]) batch.add(box(9.5, 1.2, 13, 0.5), 'matte', { x: x + side * 4.8, y: 52.6, z, rz: side * 0.09, color: '#fffdf4' });
  }
}

function chair(batch, x, z) {
  batch.add(box(20, 2.6, 19, 1.2), 'wood', { x, y: 30, z });
  batch.add(box(20, 13, 2.4, 1.2), 'wood', { x, y: 50, z: z + 10, rx: -0.1 });
  for (const dx of [-8.6, 8.6]) {
    batch.add(cylinder(1, 30), 'metal', { x: x + dx, y: 15, z: z - 7 });
    batch.add(cylinder(1, 54), 'metal', { x: x + dx, y: 27, z: z + 8.6 });
  }
}

function kitchenItem(batch, x, y, z, col, row) {
  const kind = Math.floor(random(col, row, 3) * 5);
  if (kind === 0) { // 뚜껑 덮인 냄비
    const color = choose(['#e4574f', '#f0a43a', '#4f9fd0'], random(row, col));
    batch.add(potGeometry(), 'paint', { x, y, z, color });
    batch.add(lidGeometry(), 'paint', { x, y: y + 13.4, z, color });
    for (const side of [-1, 1]) batch.add(torus(2.6, 0.8), 'metal', { x: x + side * 11.5, y: y + 9, z, rx: Math.PI / 2 });
  } else if (kind === 1) { // 도마와 채소
    batch.add(box(24, 2, 16, 0.9), 'wood', { x, y: y + 1, z });
    for (let i = 0; i < 3; i++) batch.add(sphere(3), 'paint', { x: x - 7 + i * 5, y: y + 4.6, z: z + (i % 2) * 3 - 2, color: '#e8503f' });
    batch.add(cylinder(2.2, 12, 0.7), 'matte', { x: x + 7, y: y + 4, z, rx: Math.PI / 2, color: '#f28a35' });
  } else if (kind === 2) { // 개수대와 수도꼭지
    batch.add(box(24, 1.2, 20, 0.6), 'metal', { x, y: y + 0.3, z });
    batch.add(box(20, 1.2, 16, 0.6), 'matte', { x, y: y + 0.6, z, color: '#66747b' });
    batch.add(cylinder(1.3, 14), 'metal', { x, y: y + 7, z: z - 9 });
    batch.add(torus(5, 1.2, Math.PI), 'metal', { x, y: y + 13.6, z: z - 4, ry: Math.PI / 2 });
  } else if (kind === 3) { // 쌓아 둔 접시
    for (let i = 0; i < 5; i++) batch.add(plateGeometry(), 'paint', { x, y: y + i * 1.5, z, color: '#fdfdfb' });
  } else { // 양념통
    ['#d9534a', '#f1c04b', '#6da85a'].forEach((color, i) => {
      batch.add(cylinder(2.8, 10), 'paint', { x: x - 8 + i * 8, y: y + 5, z: z - 3, color });
      batch.add(cylinder(3, 2.4), 'metal', { x: x - 8 + i * 8, y: y + 11, z: z - 3 });
    });
  }
}

function pottedPlant(batch, x, y, z, s = 1) {
  batch.add(cylinder(7, 11, 5), 'paint', { x, y: y + 5.5 * s, z, s, color: '#f4f0e8' });
  for (let i = 0; i < 5; i++) {
    batch.add(bushGeometry(), 'leaf', { x: x + Math.cos(i * 1.3) * 4 * s, y: y + (15 + (i % 3) * 4) * s, z: z + Math.sin(i * 1.3) * 4 * s, ry: i, s: 6 * s, color: choose(['#57a84c', '#6cbc5a'], (i % 2) / 2) });
  }
}

// ===== 그 밖의 타일 =====
const tileBuilders = {
  '='(batch, block, group) {
    const { x, z, w, d, front } = area(block);
    addSurface(group, 'stageFloor', x, STAGE_HEIGHT, z, w, d);
    batch.add(box(w + 2, STAGE_HEIGHT - 0.4, d + 2, 1.5), 'wood', { x, y: STAGE_HEIGHT / 2 - 0.3, z, color: '#a8744a' });
    batch.add(box(w + 4, 2.4, 3, 1), 'metal', { x, y: STAGE_HEIGHT - 0.6, z: front + 1, color: '#f0cf86' });
  },
  C(batch, block) { // 부스: 기둥과 줄무늬 지붕 (지붕은 아랫줄의 테이블까지 덮음)
    const { x, w, back } = area(block);
    const depth = TILE_DEPTH * 1.5;
    batch.add(awningGeometry(w + 8, depth), 'awning', { x, y: 204, z: back + 6 });
    for (const px of [x - w / 2 + 4, x + w / 2 - 4]) {
      batch.add(cylinder(2, 204), 'metal', { x: px, y: 102, z: back + 8 });
      batch.add(cylinder(2, 184), 'metal', { x: px, y: 92, z: back + depth * 0.9 });
    }
    batch.add(cylinder(1.6, w), 'metal', { x, y: 202, z: back + 8, rz: Math.PI / 2 });
    batch.add(box(w - 10, 34, 24, 2), 'wood', { x, y: 17, z: back + 20 }); // 뒤쪽 짐 상자
    for (let i = 0; i < block.cols; i += 2) batch.add(box(20, 16, 18, 1), 'matte', { x: block.col * TILE + 26 + i * TILE, y: 42, z: back + 20, ry: i, color: '#d9b07c' });
  },
  T(batch, block) {
    const { x, z, w, d } = area(block);
    batch.add(box(w - 2, 4, d - 4, 1.6), 'wood', { x, y: 50, z });
    batch.add(box(w - 5, 46, d - 9, 2), 'fabric', { x, y: 24, z, color: '#fff3dc' }); // 천을 두른 테이블
    eachTile(block, (tx, tz, col, row) => {
      const r = random(col, row, 5);
      if (r < 0.45) {
        batch.add(plateGeometry(), 'paint', { x: tx, y: 52, z: tz });
        for (let i = 0; i < 4; i++) batch.add(sphere(2.5), 'paint', { x: tx + Math.cos(i * 1.6) * 3, y: 55.4, z: tz + Math.sin(i * 1.6) * 3, color: choose(['#e9a14b', '#c9713b', '#f3d07a'], random(i, col)) });
      } else if (r < 0.7) {
        batch.add(box(15, 8, 13, 1.2), 'matte', { x: tx, y: 56, z: tz, ry: 0.2, color: choose(['#ffd35c', '#8fd3f0', '#ffa3b3'], r) });
      }
    });
  },
  S: (batch, block) => blockBuilders.counter(batch, block),
  F(batch, block) { // 기둥 사이에 늘어진 깃발 줄
    const { z, left } = area(block);
    const span = 4 * TILE;
    const top = 74;
    const colors = ['#ff6f6f', '#ffd24d', '#5cbcf0', '#7fd36a', '#ff9f5a'];
    for (let x = 0; x <= block.cols * TILE; x += span) {
      batch.add(cylinder(1.5, top + 4), 'wood', { x: left + x, y: (top + 4) / 2, z });
      batch.add(sphere(2.6), 'paint', { x: left + x, y: top + 6, z, color: '#ffd24d' });
    }
    for (let i = 0; i < block.cols * 2; i++) {
      const x = (i + 0.5) * 16;
      const t = (x % span) / span;
      const slope = (2 * t - 1) * 0.35;
      const y = top - 44 * t * (1 - t);
      batch.add(pennantGeometry(), 'fabric', { x: left + x, y, z, rz: slope, ry: (random(i, block.row) - 0.5) * 0.5, color: colors[i % colors.length] });
      batch.add(cylinder(0.5, 17), 'matte', { x: left + x, y, z, rz: Math.PI / 2 + slope, color: '#8a7a68' });
    }
  },
  P(batch, block, group) {
    const { x, z, w, d } = area(block);
    addSurface(group, 'paving', x, 0.8, z, w, d);
    for (const [bx, bz, bw, bd] of [[x, z - d / 2, w + 6, 6], [x, z + d / 2, w + 6, 6], [x - w / 2, z, 6, d], [x + w / 2, z, 6, d]]) {
      batch.add(box(bw, 3, bd, 1.2), 'concrete', { x: bx, y: 1, z: bz });
    }
  },
  '~'(batch, block, group) { // 물결치는 바다: worldRenderer가 매 프레임 움직임
    const { x, z, w, d } = area(block);
    const depth = d + 30;
    const geometry = new PlaneGeometry(w + 400, depth, 320, 40);
    geometry.rotateX(-Math.PI / 2);
    worldUv(geometry, 260);
    const sea = new Mesh(geometry, material('water'));
    sea.position.set(x, -9, z - 15);
    sea.receiveShadow = true;
    sea.userData.disposeGeometry = true;
    group.add(sea);
    group.userData.sea = sea;
  },
  B(batch, block) {
    const { x, z, w, d } = area(block);
    batch.add(box(w, 14, d, 2), 'concrete', { x, y: 1, z });
    for (let i = 0; i < block.cols; i += 3) batch.add(box(TILE * 3 - 2, 5, d - 6, 1.6), 'concrete', { x: (block.col + i + 1.5) * TILE, y: 9, z, color: '#f1f4f5' });
  },
  R(batch, block) {
    const { x, z, w } = area(block);
    for (const y of [24, 40, 56]) batch.add(cylinder(y === 56 ? 2.2 : 1.2, w), 'paint', { x, y, z, rz: Math.PI / 2, color: '#fbfdff' });
    for (let i = 0; i <= block.cols; i++) {
      batch.add(cylinder(1.7, 56), 'paint', { x: (block.col + i) * TILE, y: 28, z, color: '#fbfdff' });
      batch.add(sphere(3), 'metal', { x: (block.col + i) * TILE, y: 58, z });
    }
  },
  H(batch, block) {
    const { x, z, w } = area(block);
    for (let i = 0; i < 4; i++) batch.add(box(w - 4, 2.4, 6, 1), 'wood', { x, y: 30, z: z - 8 + i * 7 });
    for (let i = 0; i < 3; i++) batch.add(box(w - 4, 6, 2.4, 1), 'wood', { x, y: 40 + i * 8, z: z - 14 - i, rx: -0.15 });
    for (const side of [-1, 1]) {
      batch.add(box(3, 30, 24, 1.2), 'metal', { x: x + side * (w / 2 - 8), y: 15, z });
      batch.add(box(3, 34, 3, 1.2), 'metal', { x: x + side * (w / 2 - 8), y: 44, z: z - 15, rx: -0.15 });
    }
  },
  L(batch, block) {
    const { x, z } = area(block);
    batch.add(cylinder(3.4, 10, 6), 'paint', { x, y: 5, z, color: '#5e7480' });
    batch.add(cylinder(1.9, 170), 'paint', { x, y: 88, z, color: '#5e7480' });
    batch.add(sphere(10), 'lamp', { x, y: 182, z });
    batch.add(cylinder(1.5, 5, 3.5), 'paint', { x, y: 193, z, color: '#5e7480' });
  },
};

// ===== 맵 위쪽 벽 =====
function wallBase(batch, w, name, { trim = '#efe0c8', trimMaterial = 'wood', height = WALL_TOP } = {}) {
  batch.add(box(w + 8, height, 10, 1), name, { x: w / 2, y: height / 2, z: -5 });
  batch.add(box(w + 8, 15, 4, 1.4), trimMaterial, { x: w / 2, y: 7.5, z: 1, color: trim });
  batch.add(box(w + 8, 3, 5, 1.2), trimMaterial, { x: w / 2, y: 16, z: 1, color: trim });
}

// 창문 하나. 실내에서는 햇빛이 바닥에 떨어짐
function windowUnit(batch, x, { sunlight = false, y = 74, w = 46, h = 62 } = {}) {
  batch.add(plane(w, h), 'glass', { x, y, z: 1.2, shadow: 'receive' });
  for (const side of [-1, 0, 1]) batch.add(box(4, h + 6, 5, 1.2), 'paint', { x: x + (side * w) / 2, y, z: 1.6, color: '#fffaf0' });
  for (const side of [-1, 1]) batch.add(box(w + 4, 4, 5, 1.2), 'paint', { x, y: y + (side * h) / 2, z: 1.6, color: '#fffaf0' });
  batch.add(box(w, 2, 3.4, 0.8), 'paint', { x, y: y + 8, z: 1.4, color: '#fffaf0' });
  batch.add(box(w + 10, 3, 10, 1.2), 'wood', { x, y: y - h / 2 - 3, z: 4 });
  if (sunlight) batch.add(plane(58, 104), 'sunlight', { x: x + 26, y: 0.6, z: 70, rx: -Math.PI / 2, rz: 0.32, shadow: 'none' });
}

function windowRow(batch, from, to, options, gap = 66) {
  const count = Math.floor((to - from) / gap);
  const start = from + (to - from - count * gap) / 2 + gap / 2;
  for (let i = 0; i < count; i++) windowUnit(batch, start + i * gap, options);
}

const wallBuilders = {
  classroom(batch, w, group) {
    wallBase(batch, w, 'plaster');
    const [bw, bh] = [208, 62];
    windowRow(batch, 6, w / 2 - bw / 2 - 26, { sunlight: true });
    windowRow(batch, w / 2 + bw / 2 + 26, w - 6, { sunlight: true });
    const board = new Mesh(plane(bw - 6, bh - 6), material('chalkboard'));
    board.position.set(w / 2, 72, 2.4);
    board.receiveShadow = true;
    group.add(board);
    for (const side of [-1, 1]) {
      batch.add(box(bw + 4, 5, 6, 1.4), 'wood', { x: w / 2, y: 72 + (side * bh) / 2, z: 2 });
      batch.add(box(5, bh + 4, 6, 1.4), 'wood', { x: w / 2 + (side * bw) / 2, y: 72, z: 2 });
    }
    batch.add(box(bw - 10, 2.4, 9, 1), 'wood', { x: w / 2, y: 38, z: 6 }); // 분필 받침
    ['#ffffff', '#ffd95a', '#ff9db0'].forEach((color, i) => batch.add(cylinder(1, 8), 'matte', { x: w / 2 + 40 + i * 12, y: 40.2, z: 7, rz: Math.PI / 2, color }));
    batch.add(box(14, 5, 7, 1.2), 'fabric', { x: w / 2 - 60, y: 41.4, z: 7, color: '#5b7fb5' }); // 칠판지우개
    const clock = w / 2 + bw / 2 + 15; // 시계
    batch.add(cylinder(10, 3), 'wood', { x: clock, y: 92, z: 2, rx: Math.PI / 2 });
    batch.add(cylinder(8.6, 3.4), 'paint', { x: clock, y: 92, z: 2.4, rx: Math.PI / 2, color: '#fffef8' });
    batch.add(box(1.2, 6, 1, 0.4), 'matte', { x: clock, y: 94.4, z: 4.6, color: '#2b303b' });
    batch.add(box(5, 1.2, 1, 0.4), 'matte', { x: clock + 2, y: 92, z: 4.6, color: '#2b303b' });
  },
  kitchen(batch, w) {
    wallBase(batch, w, 'wallTile', { trim: '#a8d8cb', trimMaterial: 'paint' });
    windowRow(batch, 6, w / 2 - 96, { sunlight: true });
    windowRow(batch, w / 2 + 96, w - 6, { sunlight: true });
    for (const y of [64, 96]) batch.add(box(176, 3.6, 20, 1.4), 'wood', { x: w / 2, y, z: 9 });
    for (let i = 0; i < 7; i++) {
      const x = w / 2 - 74 + i * 25;
      const color = choose(['#e4574f', '#f0b340', '#4f9fd0', '#74b863'], random(i, 2));
      if (i % 2) batch.add(potGeometry(), 'paint', { x, y: 66, z: 10, color });
      else for (let k = 0; k < 4; k++) batch.add(plateGeometry(), 'paint', { x, y: 66 + k * 1.6, z: 10, color: '#ffffff' });
      batch.add(cylinder(4.4, 13), 'paint', { x, y: 104.5, z: 10, color });
      batch.add(cylinder(4.7, 2.6), 'metal', { x, y: 112, z: 10 });
    }
  },
  window(batch, w) {
    wallBase(batch, w, 'plaster');
    windowRow(batch, 0, w, { sunlight: true }, 80);
  },
  stage(batch, w) {
    wallBase(batch, w, 'plaster');
    windowRow(batch, 0, w * 0.22, { sunlight: true }, 70);
    windowRow(batch, w * 0.78, w, { sunlight: true }, 70);
    const cw = Math.round(w * 0.54);
    batch.add(curtainGeometry(cw, 140), 'fabric', { x: w / 2, y: 72, z: 8, color: '#cf4148' });
    batch.add(curtainGeometry(cw + 6, 22), 'fabric', { x: w / 2, y: 104, z: 14, color: '#e0555a' });
    batch.add(cylinder(2.4, cw + 20), 'metal', { x: w / 2, y: 114, z: 10, rz: Math.PI / 2, color: '#f0cf86' });
    batch.add(box(cw, 3, 2, 0.8), 'metal', { x: w / 2, y: 94, z: 20, color: '#f0cf86' });
  },
  building(batch, w) {
    wallBase(batch, w, 'brick', { trim: '#e6dccb', trimMaterial: 'paint' });
    windowRow(batch, 0, w / 2 - 60, {}, 74);
    windowRow(batch, w / 2 + 60, w, {}, 74);
    const x = w / 2; // 현관
    batch.add(box(104, 122, 14, 2), 'plaster', { x, y: 61, z: 0 });
    for (const side of [-1, 1]) {
      batch.add(plane(34, 90), 'glass', { x: x + side * 19, y: 50, z: 8 });
      for (const edge of [-18, 18]) batch.add(box(3, 94, 4, 1), 'metal', { x: x + side * 19 + edge, y: 50, z: 8 });
      batch.add(cylinder(1.4, 26), 'metal', { x: x + side * 5, y: 48, z: 12 });
      batch.add(cylinder(4, 112), 'plaster', { x: x + side * 48, y: 56, z: 22 });
    }
    batch.add(box(116, 8, 34, 2), 'concrete', { x, y: 114, z: 14 });
    batch.add(box(110, 6, 30, 2), 'concrete', { x, y: 2, z: 16 });
    for (let i = 0; i * 26 < w; i++) { // 건물 앞 화단
      const bx = i * 26 + 13;
      if (Math.abs(bx - x) > 70) batch.add(bushGeometry(), 'leaf', { x: bx, y: 9, z: 10, ry: i, s: 13 + random(i, 4) * 3, color: choose(['#58a84c', '#69b858', '#7cc866'], random(i, 9)) });
    }
  },
  sky(batch, w) {
    batch.add(plane(w + 800, 500), 'sky', { x: w / 2, y: 100, z: -90, shadow: 'none' });
    for (let i = 0; i * 24 < w + 200; i++) { // 멀리 보이는 송도의 건물
      const h = 14 + random(i, 1) * 62;
      batch.add(box(17, 160, 17, 1.5), 'paint', { x: i * 24 - 80, y: -80 + h, z: -36 - random(i, 2) * 40, color: choose(['#a9cde2', '#bcdbea', '#98c2dc', '#d3e8f2'], random(i, 3)), shadow: 'none' });
    }
  },
};

// 텍스처를 입힌 넓은 바닥
function addSurface(group, name, x, y, z, w, d) {
  const geometry = new PlaneGeometry(w, d);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(x, 0, z);
  worldUv(geometry, 128);
  const mesh = new Mesh(geometry, material(name));
  mesh.position.y = y;
  mesh.receiveShadow = true;
  mesh.userData.disposeGeometry = true;
  group.add(mesh);
}

function addGrass(batch, tiles) {
  tiles.forEach((line, row) => [...line].forEach((char, col) => {
    if (char !== '.' && char !== 'F') return;
    for (let i = 0; i < 9; i++) {
      batch.add(grassGeometry(), 'grass', {
        x: (col + random(col, row, i)) * TILE, z: (row + random(col, row, i + 30)) * TILE_DEPTH, ry: random(col, row, i + 60) * 6,
        s: 0.7 + random(col, row, i + 90) * 0.6, color: choose(['#7cc04e', '#8fd05f', '#a3dc72', '#6fb546'], random(row, col, i)), shadow: 'receive',
      });
    }
    if (random(col, row, 200) < 0.12) {
      const [x, z] = [(col + random(col, row, 201)) * TILE, (row + random(col, row, 202)) * TILE_DEPTH];
      batch.add(planterFlower(), 'matte', { x, y: 8, z, rx: 0.4, color: choose(['#ffffff', '#ffd95a', '#ffb3c7'], random(col, row, 203)), shadow: 'receive' });
      batch.add(sphere(1.1), 'matte', { x, y: 8.8, z: z + 0.3, color: '#f5a623', shadow: 'receive' });
    }
  }));
}

// ===== 맵 위의 물건 (data/maps의 objects) =====
const objectBuilders = {
  door(batch, x, z) {
    batch.add(box(34, 128, 8, 1.6), 'wood', { x, y: 64, z, color: '#b98354' });
    batch.add(box(27, 120, 9, 1.4), 'wood', { x, y: 61, z: z + 0.6 });
    batch.add(plane(17, 34), 'glass', { x, y: 88, z: z + 5.4 });
    batch.add(box(19, 40, 10.4, 1.2), 'wood', { x, y: 34, z: z + 0.6, color: '#e2b483' });
    batch.add(sphere(2.4), 'metal', { x: x + 9.5, y: 60, z: z + 6.5, color: '#ffd873' });
  },
  sign(batch, x, z) {
    batch.add(cylinder(1.8, 44), 'wood', { x, y: 22, z, color: '#b98354' });
    batch.add(box(32, 24, 4, 1.6), 'wood', { x, y: 48, z: z + 2 });
    batch.add(box(26, 18, 4.6, 0.8), 'matte', { x, y: 48, z: z + 2.2, color: '#fff8e6' });
    for (let i = 0; i < 3; i++) batch.add(box(18 - i * 4, 1.6, 5, 0.4), 'matte', { x, y: 53 - i * 5, z: z + 2.4, color: '#8a6a4a' });
  },
  chest(batch, x, z) {
    batch.add(box(28, 16, 20, 2), 'wood', { x, y: 8, z, color: '#c98a52' });
    batch.add(box(29, 9, 21, 4), 'wood', { x, y: 20, z, color: '#d99a60' });
    for (const side of [-1, 1]) batch.add(box(3, 26, 22, 1.2), 'metal', { x: x + side * 9, y: 13, z, color: '#f0cf86' });
    batch.add(box(6, 8, 3, 1), 'metal', { x, y: 15, z: z + 10.5, color: '#ffd873' });
  },
  workbench(batch, x, z) {
    desk(batch, x, z, 3, 1);
  },
};

const EXIT_ANGLES = { down: 0, right: Math.PI / 2, up: Math.PI, left: -Math.PI / 2 };

function exitDirection(exit, map) {
  if (exit.x === 0) return 'left';
  if (exit.x + exit.width >= map.columns) return 'right';
  return exit.y === 0 ? 'up' : 'down';
}

// 출입구 매트. 조건에 따라 보였다 숨겼다 하므로 하나씩 따로 만듦
function buildExit(exit, map) {
  const group = new Group();
  const batch = new InstanceBatch();
  const { x, z, w, d } = area({ col: exit.x, row: exit.y, cols: exit.width, rows: exit.height });
  batch.add(box(w - 2, 2.4, d - 2, 1.1), 'fabric', { x, y: 1.2, z, color: '#3f9a72', shadow: 'receive' });
  batch.add(box(w - 8, 2.8, d - 8, 1.1), 'fabric', { x, y: 1.3, z, color: '#6fd0a2', shadow: 'receive' });
  batch.add(plane(24, 24), 'arrow', { x, y: 3.2, z, rx: -Math.PI / 2, rz: EXIT_ANGLES[exitDirection(exit, map)], shadow: 'none' });
  batch.build(group);
  return group;
}

// 맵 하나의 3D 모형. userData: sea(움직이는 바다), exits(출입구 -> 매트)
export function buildMap(map, objects, exits) {
  const { data, theme } = map;
  const group = new Group();
  const batch = new InstanceBatch();

  // 바다가 있는 줄에는 바닥을 깔지 않음
  const seaRows = data.tiles.filter((line) => line[0] === '~').length;
  const floorDepth = (data.rows - seaRows) * TILE_DEPTH;
  addSurface(group, FLOORS[theme.floor], map.width / 2, 0, seaRows * TILE_DEPTH + floorDepth / 2, map.width, floorDepth);
  if (theme.floor === 'yard') addGrass(batch, data.tiles);

  for (const block of findBlocks(data.tiles, '#')) blockBuilders[theme.block](batch, block, group);
  for (const [char, build] of Object.entries(tileBuilders)) {
    for (const block of findBlocks(data.tiles, char)) build(batch, block, group);
  }
  wallBuilders[theme.wall](batch, map.width, group);

  for (const object of objects) {
    objectBuilders[object.type]?.(batch, object.x + object.width / 2, (object.y + object.height * 0.6) * DEPTH);
  }
  batch.build(group);

  group.userData.exits = new Map();
  for (const exit of exits) {
    const mat = buildExit(exit, map);
    group.userData.exits.set(exit, mat);
    group.add(mat);
  }
  return group;
}
