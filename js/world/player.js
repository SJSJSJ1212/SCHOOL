// 플레이어: 입력에 따라 이동하고 자신을 그림
import { moveWithCollision } from './collision.js';

export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 32;
    this.height = 32;
    this.speed = 180; // 초당 픽셀
  }

  // map: 벽 충돌과 이동 범위, obstacles: NPC 등 통과할 수 없는 대상
  update(deltaTime, input, map, obstacles) {
    this.move(deltaTime, input, map, obstacles);
    this.clampToBounds(map);
  }

  move(deltaTime, input, map, obstacles) {
    let directionX = 0;
    let directionY = 0;

    if (input.isDown('KeyA')) directionX -= 1;
    if (input.isDown('KeyD')) directionX += 1;
    if (input.isDown('KeyW')) directionY -= 1;
    if (input.isDown('KeyS')) directionY += 1;

    const length = Math.hypot(directionX, directionY);
    if (length === 0) return;

    // 정규화: 대각선도 같은 속도로 이동
    const distance = this.speed * deltaTime;
    moveWithCollision(
      this,
      (directionX / length) * distance,
      (directionY / length) * distance,
      map,
      obstacles
    );
  }

  // 영역 밖으로 나가지 않게 제한
  clampToBounds(bounds) {
    this.x = Math.max(0, Math.min(this.x, bounds.width - this.width));
    this.y = Math.max(0, Math.min(this.y, bounds.height - this.height));
  }

  render(ctx) {
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(Math.round(this.x), Math.round(this.y), this.width, this.height);
  }
}