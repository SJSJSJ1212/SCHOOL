// 타일 그림: 이미지 파일 없이 코드로 그리는 픽셀아트 (캐릭터와 같은 2배 픽셀)
// 어떤 맵에 어떤 그림을 쓸지는 data/mapThemes.js
const PIXEL = 2; // 그림의 한 점 = 화면 2px (캐릭터와 같은 굵기)
export const WALL_HEIGHT = 64; // 맵 위쪽에 덧그리는 벽의 높이(px)

// (x, y)를 왼쪽 위로 하는 붓: p(색, 점 단위 x, y, 너비, 높이)
const brush = (ctx, x, y) => (color, px, py, w = 1, h = 1) => {
  ctx.fillStyle = color;
  ctx.fillRect(x + px * PIXEL, y + py * PIXEL, w * PIXEL, h * PIXEL);
};

// 자리마다 늘 같은 값이 나오는 무작위 수 (0 이상 max 미만)
const pick = (col, row, max) => Math.abs((col * 73856093) ^ (row * 19349663)) % max;

// ===== 바닥 (16 x 16점) =====
const floors = {
  wood(p, col, row) {
    p('#f3deb6', 0, 0, 16, 16);
    p('#f7e6c4', pick(col, row, 9) + 1, 3, 6);
    p('#ebd2a4', pick(row, col, 8) + 2, 11, 5);
    p('#e2c797', 0, 7, 16);
    p('#e2c797', 0, 15, 16);
    if ((col + row * 2) % 4 === 0) p('#e2c797', 3, 0, 1, 7); // 긴 널빤지의 이음매
    if ((col + row * 3) % 4 === 2) p('#e2c797', 11, 8, 1, 7);
  },
  tile(p, col, row) {
    p((col + row) % 2 ? '#e6f1ee' : '#f8fbfa', 0, 0, 16, 16);
    p('#d3e3df', 0, 15, 16);
    p('#d3e3df', 15, 0, 1, 16);
    p('#ffffff', 2, 2, 3);
  },
  hall(p, col, row) {
    p('#eff2ea', 0, 0, 16, 16);
    p('#dfe5d8', 0, 15, 16);
    p('#dfe5d8', 15, 0, 1, 16);
    p('#e2e8dc', pick(col, row, 11) + 1, pick(row, col, 11) + 1, 2);
    p('#ffffff', pick(col + 5, row, 11) + 2, pick(row + 3, col, 11) + 2, 2);
  },
  gym(p, col, row) {
    p(row % 2 ? '#f0cd95' : '#f3d29c', 0, 0, 16, 16);
    p('#e4bc7f', 0, 7, 16);
    p('#e4bc7f', 0, 15, 16);
    if ((col + row * 3) % 5 === 0) p('#e4bc7f', 6, 0, 1, 7);
    if ((col + row * 2) % 5 === 3) p('#e4bc7f', 10, 8, 1, 7);
    p('#f8dfb3', pick(row, col, 9) + 2, 10, 5);
  },
  yard(p, col, row) {
    p('#b5dd86', 0, 0, 16, 16);
    const x = pick(col, row, 11) + 1;
    const y = pick(row + 7, col, 11) + 2;
    p('#9ccb6e', x, y, 1, 2);
    p('#9ccb6e', x + 2, y, 1, 2);
    p('#c6e89b', (x + 7) % 14, (y + 6) % 14, 3);
    if (pick(col, row, 13) === 0) {
      p('#ffffff', (x + 5) % 13, (y + 4) % 13, 3, 1);
      p('#ffffff', (x + 6) % 13, (y + 3) % 13, 1, 3);
      p('#ffd54f', (x + 6) % 13, (y + 4) % 13);
    }
  },
  plaza(p, col, row) { // 보도블록
    p('#efe5d2', 0, 0, 16, 16);
    p('#dccfb6', 0, 7, 16);
    p('#dccfb6', 0, 15, 16);
    p('#dccfb6', 7, 0, 1, 7);
    p('#dccfb6', 15, 8, 1, 7);
    if (pick(col, row, 3) === 0) p('#f5d9c4', 8, 0, 8, 7);
    if (pick(col, row, 4) === 1) p('#f7efdf', 0, 8, 15, 7);
  },
  promenade(p, col, row) {
    floors.plaza(p, col, row);
  },
  stage(p, col, row) {
    p('#d99f63', 0, 0, 16, 16);
    p('#c98d51', 0, 7, 16);
    p('#c98d51', 0, 15, 16);
    if ((col + row * 2) % 4 === 0) p('#c98d51', 5, 8, 1, 7);
    p('#e4b07a', pick(row, col, 9) + 2, 3, 5);
  },
};

// ===== 앞면이 보이는 물건: 윗면을 칠하고, 바로 아래가 비어 있으면 앞면도 그림 =====
// near: { up, down, left, right } 같은 물건이 이어지는지
function box(p, near, { top, light, line, front, frontHeight = 7 }) {
  p(top, 0, 0, 16, 16);
  if (!near.up) p(light, 0, 1, 16, 1);
  if (!near.down) {
    p(front, 0, 16 - frontHeight, 16, frontHeight);
    p(line, 0, 15 - frontHeight, 16);
    p(line, 0, 15, 16);
  }
  if (!near.up) p(line, 0, 0, 16);
  if (!near.left) p(line, 0, 0, 1, 16);
  if (!near.right) p(line, 15, 0, 1, 16);
}

const blocks = {
  // 두 줄짜리 묶음의 윗줄은 책상, 아랫줄은 의자
  desks(p, near, col, row, paintFloor) {
    paintFloor();
    if (!near.up) {
      p('#b98a58', 1, 3, 14, 13);
      p('#efc88f', 2, 4, 12, 8);
      p('#f8dcae', 2, 4, 12, 1);
      p('#d6a86c', 2, 12, 12, 3);
      if (pick(col, row, 3) === 0) { // 공책과 연필
        p('#5b9bd5', 4, 6, 5, 4);
        p('#ffffff', 5, 7, 3, 1);
        p('#f2b134', 10, 6, 1, 4);
      } else if (pick(col, row, 3) === 1) { // 펼친 책
        p('#ffffff', 4, 6, 8, 4);
        p('#c9d1db', 8, 6, 1, 4);
      }
    } else {
      p('#8f99a8', 3, 12, 1, 3);
      p('#8f99a8', 12, 12, 1, 3);
      p('#b98a58', 3, 2, 10, 10);
      p('#e3b679', 4, 3, 8, 5);
      p('#efc88f', 4, 9, 8, 2);
    }
  },
  table(p, near) {
    box(p, near, { top: '#e9bd84', light: '#f6d6a8', line: '#a9784a', front: '#cf9c62' });
    if (!near.down) p('#b98652', 3, 11, 10, 1);
  },
  counter(p, near, col, row) {
    box(p, near, { top: '#eef3f5', light: '#ffffff', line: '#8fa3ad', front: '#a9d5cb' });
    if (!near.down) {
      p('#8dbfb4', 7, 9, 1, 6);
      p('#ffffff', 5, 11, 1, 2);
      p('#ffffff', 9, 11, 1, 2);
    }
    if (near.up) return;
    const item = pick(col, row, 5);
    if (item === 0) { // 냄비
      p('#6b7a86', 3, 3, 10, 5);
      p('#e4574f', 4, 3, 8, 5);
      p('#f58a80', 5, 4, 6, 1);
    } else if (item === 1) { // 도마와 채소
      p('#d6a86c', 2, 3, 11, 5);
      p('#6dbb5a', 4, 4, 3, 2);
      p('#f08a3c', 8, 5, 3, 2);
    } else if (item === 2) { // 개수대
      p('#b9c7ce', 3, 3, 10, 5);
      p('#8fa3ad', 4, 4, 8, 3);
      p('#e6edf0', 7, 2, 2, 3);
    } else if (item === 3) { // 접시
      p('#c3d0d6', 4, 3, 7, 5);
      p('#ffffff', 5, 3, 5, 4);
    }
  },
  lockers(p, near, col) {
    box(p, near, { top: '#cfe3ee', light: '#eaf5fb', line: '#6f97ad', front: '#8fc1da', frontHeight: 12 });
    if (near.down) return;
    p('#6f97ad', 7, 4, 1, 11);
    for (const x of [2, 10]) {
      p('#74a9c4', x, 6, 3, 1);
      p('#74a9c4', x, 8, 3, 1);
      p(col % 3 === 0 && x === 2 ? '#ffd54f' : '#eaf5fb', x + 3, 11, 1, 2);
    }
  },
  pillar(p, near) {
    box(p, near, { top: '#f6f1e6', light: '#ffffff', line: '#c4b79c', front: '#e6dcc6', frontHeight: 9 });
    p('#ffffff', 4, 1, 2, 14);
    p('#ddd1b8', 11, 1, 2, 14);
  },
  hedge(p, near, col, row) {
    box(p, near, { top: '#6fbf5f', light: '#93d681', line: '#3f8a42', front: '#d9a77c', frontHeight: 5 });
    if (!near.down) p('#c08a60', 0, 13, 16, 1);
    for (let i = 0; i < 4; i++) {
      const x = pick(col * 4 + i, row, 11) + 2;
      const y = pick(row * 4 + i, col, 7) + 2;
      p('#58a84d', x, y, 2, 1);
      p('#93d681', x - 1, y + 1, 1, 1);
    }
    const flower = ['#ff8fab', '#ffffff', '#ffd54f'][pick(col, row, 3)];
    p(flower, pick(col, row, 10) + 2, pick(row, col, 5) + 3, 2, 2);
  },
  wall(p) { // 허리 높이의 나무 벽판
    p('#fbf6ea', 0, 0, 16, 5);
    p('#c99c68', 0, 5, 16, 1);
    p('#e3bd8b', 0, 6, 16, 8);
    p('#d3a975', 7, 6, 1, 8);
    p('#d3a975', 15, 6, 1, 8);
    p('#b98a58', 0, 14, 16, 2);
  },
};

// ===== 맵 데이터의 나머지 글자 =====
const special = {
  '=': (p, near, col, row) => {
    floors.stage(p, col, row);
    if (!near.down) { // 무대 앞턱
      p('#f3d29c', 0, 9, 16, 1);
      p('#a86f3d', 0, 10, 16, 6);
      p('#8f5a2e', 7, 11, 1, 5);
    }
  },
  C: (p, near, col) => { // 부스 천막
    const stripe = col % 2 ? '#ffffff' : '#f2645a';
    p(stripe, 0, 0, 16, 13);
    p('rgba(255, 255, 255, 0.35)', 0, 1, 16, 2);
    p('rgba(60, 30, 40, 0.14)', 0, 10, 16, 3);
    p(stripe, 1, 13, 14, 1);
    p(stripe, 3, 14, 10, 1);
    p('#c8463e', 0, 0, 16, 1);
  },
  T: (p, near) => box(p, near, { top: '#f1c98f', light: '#fbe2b8', line: '#a9784a', front: '#d9a468' }),
  S: (p, near, col, row) => blocks.counter(p, near, col, row),
  F: (p, near, col) => { // 줄에 매단 깃발
    p('#8a7a68', 0, 3, 16, 1);
    const colors = ['#ff7f7f', '#ffd54f', '#6cc5f0', '#8fd97a'];
    [2, 10].forEach((x, i) => {
      const color = colors[(col * 2 + i) % colors.length];
      p(color, x, 4, 5, 2);
      p(color, x + 1, 6, 3, 2);
      p(color, x + 2, 8, 1, 2);
    });
  },
  P: (p, near, col, row) => floors.plaza(p, col, row),
  '~': (p, near, col, row) => {
    p(row % 2 ? '#6cc3ea' : '#7bcdf0', 0, 0, 16, 16);
    p('#b5e6fa', pick(col, row, 9) + 1, 4, 5);
    p('#ffffff', pick(row, col, 10) + 2, 11, 3);
    p('#58b2dd', pick(col + 3, row, 8) + 2, 13, 6);
  },
  B: (p, near, col, row) => {
    p('#d5dadd', 0, 0, 16, 16);
    p('#eef1f2', 0, 0, 16, 2);
    p('#bcc4c9', 0, 15, 16);
    p('#bcc4c9', row % 2 ? 4 : 12, 2, 1, 13);
  },
  R: (p) => { // 난간
    p('#ffffff', 0, 3, 16, 2);
    p('#b7c5cf', 0, 5, 16, 1);
    p('#ffffff', 0, 9, 16, 1);
    for (const x of [1, 9]) {
      p('#ffffff', x, 3, 2, 12);
      p('#b7c5cf', x + 2, 6, 1, 9);
    }
  },
  H: (p) => { // 벤치
    p('#7b5a3c', 1, 12, 2, 3);
    p('#7b5a3c', 13, 12, 2, 3);
    p('#c98d51', 0, 3, 16, 3);
    p('#e0a869', 0, 3, 16, 1);
    p('#c98d51', 0, 8, 16, 4);
    p('#e0a869', 0, 8, 16, 1);
  },
  L: (p) => { // 가로등
    p('#5f7482', 7, 5, 2, 10);
    p('#5f7482', 5, 14, 6, 1);
    p('#fff3b8', 4, 0, 8, 5);
    p('#ffd54f', 5, 1, 6, 3);
  },
};

// 바닥 위에 얹는 그림이라 바닥을 먼저 깔아야 하는 글자
const NEEDS_FLOOR = new Set(['C', 'F', 'R', 'H', 'L']);

// ===== 맵 위쪽 벽 (높이 32점) =====
const BASE = '#fdf8ec';

function plainWall(p, w, color = BASE, trim = '#d9b283') {
  p(color, 0, 0, w, 32);
  p('#ffffff', 0, 0, w, 2);
  p(trim, 0, 27, w, 5);
  p('#c2965f', 0, 31, w, 1);
  p('#ecd0a5', 0, 27, w, 1);
}

function drawWindow(p, x, w = 22) {
  p('#b98a58', x, 5, w, 19);
  p('#fff9ec', x + 1, 6, w - 2, 17);
  p('#a5dcf7', x + 2, 7, w - 4, 15);
  p('#c9ecfb', x + 2, 16, w - 4, 6);
  p('#ffffff', x + 4, 10, 6, 2);
  p('#ffffff', x + 6, 9, 3, 1);
  p('#a4d67d', x + 2, 20, w - 4, 2);
  p('#fff9ec', x + Math.floor(w / 2) - 1, 7, 2, 15);
  p('#e2c39a', x - 1, 24, w + 2, 1);
}

function windowsAlong(p, from, to, gap = 30) {
  for (let x = from; x + 22 <= to; x += gap) drawWindow(p, x);
}

const walls = {
  classroom(p, w) {
    plainWall(p, w);
    const board = Math.floor(w / 2) - 44;
    windowsAlong(p, 12, board - 4);
    windowsAlong(p, board + 100, w - 20);
    p('#b98a58', board, 4, 88, 21); // 칠판
    p('#3f8f6b', board + 2, 6, 84, 16);
    p('#4b9e79', board + 2, 6, 84, 2);
    p('#e8f5ee', board + 8, 10, 14, 1);
    p('#e8f5ee', board + 8, 13, 22, 1);
    p('#ffe48a', board + 8, 16, 10, 1);
    p('#e2c39a', board + 2, 22, 84, 2);
    p('#ffffff', board + 60, 22, 5, 1);
    p('#ff9eb0', board + 67, 22, 4, 1);
    p('#7b5a3c', board + 92, 7, 8, 8); // 시계
    p('#ffffff', board + 93, 8, 6, 6);
    p('#2b303b', board + 96, 9, 1, 3);
    p('#2b303b', board + 96, 11, 2, 1);
  },
  kitchen(p, w) {
    plainWall(p, w, '#eef8f5', '#a9d5cb');
    for (let x = 0; x < w; x += 8) p('#dcefe9', x, 2, 1, 25);
    for (let y = 8; y < 27; y += 7) p('#dcefe9', 0, y, w, 1);
    windowsAlong(p, 14, Math.floor(w / 2) - 34);
    windowsAlong(p, Math.floor(w / 2) + 36, w - 10);
    const x = Math.floor(w / 2) - 30; // 선반과 그릇
    p('#c99c68', x, 15, 60, 2);
    const colors = ['#f2645a', '#ffd54f', '#6cc5f0', '#ffffff', '#8fd97a'];
    for (let i = 0; i < 6; i++) p(colors[i % 5], x + 3 + i * 10, 10, 6, 5);
  },
  window(p, w) {
    plainWall(p, w);
    windowsAlong(p, 12, w - 6, 34);
  },
  stage(p, w) {
    plainWall(p, w);
    windowsAlong(p, 10, Math.floor(w * 0.22), 28);
    windowsAlong(p, Math.floor(w * 0.8), w - 4, 28);
    const from = Math.floor(w * 0.24);
    const to = from + Math.floor((w * 0.54) / 6) * 6;
    for (let x = from; x < to; x += 6) { // 커튼 (폭은 6의 배수)
      p('#e0605f', x, 3, 6, 26);
      p('#ef8480', x + 1, 3, 2, 26);
      p('#c44a4d', x + 5, 3, 1, 26);
    }
    p('#ffd976', from, 2, to - from, 3);
    p('#ffd976', from, 28, to - from, 1);
  },
  building(p, w) {
    p('#fbe9d0', 0, 0, w, 32);
    p('#f1b98a', 0, 0, w, 3);
    p('#e8a673', 0, 3, w, 1);
    windowsAlong(p, 8, w - 4, 28);
    const door = Math.floor(w / 2) - 14; // 현관
    p('#fbe9d0', door - 14, 4, 56, 24);
    p('#b98a58', door, 6, 28, 26);
    p('#a5dcf7', door + 2, 8, 11, 22);
    p('#a5dcf7', door + 15, 8, 11, 22);
    p('#e6f7fe', door + 4, 10, 2, 10);
    p('#e6f7fe', door + 17, 10, 2, 10);
    p('#d8c3a5', 0, 29, w, 3);
    p('#b98a58', door, 29, 28, 3);
  },
  sky(p, w) {
    p('#bfe8fb', 0, 0, w, 32);
    p('#d9f2fd', 0, 18, w, 14);
    for (let x = 6; x < w; x += 58) { // 구름
      p('#ffffff', x, 9, 20, 4);
      p('#ffffff', x + 4, 6, 10, 3);
    }
    for (let i = 0; i * 11 < w; i++) { // 멀리 보이는 송도의 건물들
      const h = 5 + pick(i, 3, 14);
      p('#a9cfe3', i * 11 + 2, 32 - h, 7, h);
      p('#cfe7f3', i * 11 + 4, 34 - h, 1, Math.max(1, h - 4));
    }
  },
};

// 맵 전체를 한 장의 그림으로 그려 둠 (매 프레임 다시 그리지 않도록). 위쪽 WALL_HEIGHT만큼은 벽
export function paintMap({ tiles, columns, rows, tileSize }, theme) {
  const canvas = document.createElement('canvas');
  canvas.width = columns * tileSize;
  canvas.height = rows * tileSize + WALL_HEIGHT;
  const ctx = canvas.getContext('2d');

  walls[theme.wall](brush(ctx, 0, 0), canvas.width / PIXEL);

  const charAt = (col, row) => tiles[row]?.[col];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const char = charAt(col, row);
      const p = brush(ctx, col * tileSize, row * tileSize + WALL_HEIGHT);
      const near = {
        up: charAt(col, row - 1) === char,
        down: charAt(col, row + 1) === char,
        left: charAt(col - 1, row) === char,
        right: charAt(col + 1, row) === char,
      };
      const paintFloor = () => floors[theme.floor](p, col, row);

      if (char === '#') blocks[theme.block](p, near, col, row, paintFloor);
      else if (special[char]) {
        if (NEEDS_FLOOR.has(char)) paintFloor();
        special[char](p, near, col, row);
      } else paintFloor();
    }
  }
  return canvas;
}

// 출입구: 바닥에 까는 매트와 나가는 방향 화살표
export function paintExit(ctx, exit, map) {
  const size = map.tileSize;
  const x = exit.x * size;
  const y = exit.y * size;
  const w = exit.width * size;
  const h = exit.height * size;
  const p = brush(ctx, x, y);
  p('#3f8f6b', 0, 0, w / PIXEL, h / PIXEL);
  p('#6cc29a', 1, 1, w / PIXEL - 2, h / PIXEL - 2);
  p('#7fd0aa', 2, 2, w / PIXEL - 4, h / PIXEL - 4);

  const dx = exit.x === 0 ? -1 : exit.x + exit.width >= map.columns ? 1 : 0;
  const dy = dx !== 0 ? 0 : exit.y === 0 ? -1 : 1;
  ctx.fillStyle = '#ffffff';
  const cx = x + w / 2;
  const cy = y + h / 2;
  for (let i = 0; i < 5; i++) { // 계단 모양 삼각형
    const along = (i - 2) * PIXEL;
    const half = (5 - i) * PIXEL;
    if (dx) ctx.fillRect(cx + along * dx - PIXEL / 2, cy - half, PIXEL, half * 2);
    else ctx.fillRect(cx - half, cy + along * dy - PIXEL / 2, half * 2, PIXEL);
  }
}

// 맵 위의 물건 (한 칸 크기, 문은 위로 반 칸 더 큼)
export const objectPainters = {
  door(ctx, x, y) {
    const p = brush(ctx, x, y - 16);
    p('#8a5a34', 0, 0, 16, 24);
    p('#d9985c', 1, 1, 14, 23);
    p('#e9b27a', 2, 2, 12, 1);
    p('#a5dcf7', 4, 4, 8, 7);
    p('#e6f7fe', 5, 5, 2, 4);
    p('#c17f45', 3, 14, 10, 8);
    p('#ffd54f', 12, 12, 2, 2);
  },
  sign(ctx, x, y) {
    const p = brush(ctx, x, y);
    p('#8a5a34', 7, 9, 2, 7);
    p('#8a5a34', 1, 0, 14, 10);
    p('#f8dcae', 2, 1, 12, 8);
    p('#b98a58', 4, 3, 8, 1);
    p('#b98a58', 4, 5, 6, 1);
  },
  chest(ctx, x, y) {
    const p = brush(ctx, x, y);
    p('#7b4f2c', 1, 3, 14, 12);
    p('#d9985c', 2, 4, 12, 4);
    p('#c17f45', 2, 9, 12, 5);
    p('#ffd54f', 7, 7, 2, 4);
  },
  workbench(ctx, x, y) {
    blocks.table(brush(ctx, x, y), { up: false, down: false, left: false, right: false });
  },
};
