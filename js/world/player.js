// 플레이어: 4방향(상/하/좌/우) 이동 + 충돌
import { moveWithCollision } from './collision.js';

// 4방향 이동 (스프라이트가 상/하/좌/우 4방향만 쓰므로 대각선 없음)
const DIRECTION_KEYS = [
  { name: 'up', code: 'KeyW', dx: 0, dy: -1 },
  { name: 'down', code: 'KeyS', dx: 0, dy: 1 },
  { name: 'left', code: 'KeyA', dx: -1, dy: 0 },
  { name: 'right', code: 'KeyD', dx: 1, dy: 0 },
];

export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 32;
    this.height = 32;
    this.speed = 180;
    this.facing = 'down'; // 바라보는 방향 (이후 스프라이트에 사용)
    this.heldDirections = []; // 눌려 있는 방향키 (나중에 누른 것이 뒤)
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

  render(ctx) {
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }
}