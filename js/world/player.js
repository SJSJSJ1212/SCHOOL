// 플레이어: 4방향(상/하/좌/우) 이동 + 충돌
import { moveWithCollision } from './collision.js';

// 4방향 이동 (스프라이트가 상/하/좌/우 4방향만 쓰므로 대각선 없음)
const DIRECTION_KEYS = [
  { name: 'up', code: 'KeyW', dx: 0, dy: -1 },
  { name: 'down', code: 'KeyS', dx: 0, dy: 1 },
  { name: 'left', code: 'KeyA', dx: -1, dy: 0 },
  { name: 'right', code: 'KeyD', dx: 1, dy: 0 },
];

// ===== 스프라이트 설정 (char_player.png: 128x192, 가로 4칸 x 세로 4줄) =====
const SPRITE_URL = new URL('../../assets/sprites/char_player.png', import.meta.url).href;
const FRAME_W = 32;
const FRAME_H = 48;
const ROW_BY_FACING = { down: 0, up: 1, left: 2, right: 3 }; // 시트의 줄 순서
const WALK_SEQUENCE = [1, 2, 3, 2]; // Walk1 → Walk2 → Walk3 → Walk2
const WALK_FPS = 8;                  // 걷기 애니메이션 속도
const SPRITE_Y_OFFSET = 1;           // 발 끝을 충돌 박스 아래에 맞추는 보정(px)

const spriteImage = new Image();
// 로딩 실패 시 어떤 주소를 못 찾았는지 콘솔에 정확히 알려줌 (파일 위치/이름 점검용)
spriteImage.onerror = () => console.error(`[Player] 스프라이트를 불러오지 못했습니다: ${SPRITE_URL}`);
spriteImage.src = SPRITE_URL;

export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 32;
    this.height = 32;
    this.speed = 180;
    this.facing = 'down'; // 바라보는 방향 (이후 스프라이트에 사용)
    this.heldDirections = []; // 눌려 있는 방향키 (나중에 누른 것이 뒤)

    // 애니메이션 상태: 위치가 바뀌었는지로 걷는 중인지 판단 (컷신 이동도 자동 반영)
    this.lastRenderX = x;
    this.lastRenderY = y;
    this.lastRenderTime = performance.now();
    this.walkTime = 0;
  }

  update(deltaTime, input, map, obstacles) {
    this.move(deltaTime, input, map, obstacles);
  }

  // 눌린 방향키 중 가장 나중에 누른 하나만 적용 (W+D를 같이 눌러도 대각선으로 가지 않음)
  move(deltaTime, input, map, obstacles) {
    this.heldDirections = this.heldDirections.filter((key) => input.isDown(key.code));
    for (const key of DIRECTION_KEYS) {
      if (input.isDown(key.code) && !this.heldDirections.includes(key)) this.heldDirections.push(key);
    }

    const direction = this.heldDirections.at(-1);
    if (!direction) return;

    this.facing = direction.name;
    const distance = this.speed * deltaTime;
    moveWithCollision(this, direction.dx * distance, direction.dy * distance, map, obstacles);
  }

  // 이전 프레임과 위치를 비교해 걷기 시간/바라보는 방향을 갱신
  updateAnimation() {
    const now = performance.now();
    const dt = Math.min((now - this.lastRenderTime) / 1000, 0.1);
    this.lastRenderTime = now;

    const dx = this.x - this.lastRenderX;
    const dy = this.y - this.lastRenderY;
    this.lastRenderX = this.x;
    this.lastRenderY = this.y;

    if (dx === 0 && dy === 0) {
      this.walkTime = 0; // 멈추면 Idle
      return;
    }
    // 컷신(movePlayer)은 facing을 바꾸지 않으므로 이동 방향으로 보정
    if (Math.abs(dx) > Math.abs(dy)) this.facing = dx > 0 ? 'right' : 'left';
    else this.facing = dy > 0 ? 'down' : 'up';
    this.walkTime += dt;
  }

  render(ctx) {
    this.updateAnimation();

    // 이미지 로딩 전에는 기존 네모로 대체
    if (!spriteImage.complete || spriteImage.naturalWidth === 0) {
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(this.x, this.y, this.width, this.height);
      return;
    }

    const column = this.walkTime > 0
      ? WALK_SEQUENCE[Math.floor(this.walkTime * WALK_FPS) % WALK_SEQUENCE.length]
      : 0;
    const row = ROW_BY_FACING[this.facing] ?? 0;

    ctx.imageSmoothingEnabled = false; // 픽셀아트가 흐려지지 않게
    ctx.drawImage(
      spriteImage,
      column * FRAME_W, row * FRAME_H, FRAME_W, FRAME_H,
      Math.round(this.x), Math.round(this.y + this.height - FRAME_H + SPRITE_Y_OFFSET),
      FRAME_W, FRAME_H,
    );
  }
}