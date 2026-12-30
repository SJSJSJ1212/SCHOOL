<<<<<<< HEAD
// 플레이어: 4방향(상/하/좌/우) 이동 + 충돌
import { moveWithCollision } from './collision.js';
import { CharacterSprite } from './characterSprite.js';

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
    this.facing = 'down'; // 바라보는 방향 (스프라이트의 줄)
    this.heldDirections = []; // 눌려 있는 방향키 (나중에 누른 것이 뒤)

    this.sprite = new CharacterSprite(this, 'char_player.png');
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
    if (this.sprite.render(ctx)) return;

    // 이미지 로딩 전에는 기존 네모로 대체
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }
}
=======
// 플레이어: 4방향(상/하/좌/우) 이동 + 충돌
import { moveWithCollision } from './collision.js';
import { CharacterSprite } from './characterSprite.js';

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
    this.facing = 'down'; // 바라보는 방향 (스프라이트의 줄)
    this.heldDirections = []; // 눌려 있는 방향키 (나중에 누른 것이 뒤)

    this.sprite = new CharacterSprite(this, 'char_player.png');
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
    if (this.sprite.render(ctx)) return;

    // 이미지 로딩 전에는 기존 네모로 대체
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
