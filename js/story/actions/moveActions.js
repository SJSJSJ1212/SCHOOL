<<<<<<< HEAD
// 자동 이동: 플레이어 / NPC를 지정한 칸까지 상/하/좌/우로만 이동 (대각선 없음)
// 데이터: { type: 'movePlayer', to: { col, row }, speed?: 120, instant?: false, first?: 'y' }
//         { type: 'moveNpc', npcId: 'id', to: { col, row }, speed?, instant?, first?, facing?: 'down' }
// first: 꺾어서 가야 할 때 먼저 움직일 방향. 'y'(기본, 상하 먼저) / 'x'(좌우 먼저)
// instant: true면 이동 없이 바로 그 위치에 놓음
// 컷신 중에는 벽/오브젝트 충돌을 확인하지 않으므로, 경로는 데이터에서 비워 둘 것
import { Action } from './action.js';

const DEFAULT_SPEED = 120; // 초당 픽셀

class MoveAction extends Action {
  // 이동시킬 대상(x, y를 가진 객체)을 찾아 반환. 하위 클래스가 구현
  findEntity() {
    return null;
  }

  start() {
    this.entity = this.findEntity();
    if (!this.entity) {
      this.finished = true;
      return;
    }

    const tileSize = this.context.scene.map.tileSize;
    this.targetX = this.params.to.col * tileSize;
    this.targetY = this.params.to.row * tileSize;

    if (this.params.instant) this.skip();
  }

  update(deltaTime) {
    if (this.finished) return;

    // 한 번에 한 축만 움직임: 먼저 갈 축이 끝나면 나머지 축으로 이동
    const step = (this.params.speed ?? DEFAULT_SPEED) * deltaTime;
    const [first, second] = this.params.first === 'x' ? ['x', 'y'] : ['y', 'x'];
    const axis = this.entity[first] !== this.targetOf(first) ? first : second;
    const remaining = this.targetOf(axis) - this.entity[axis];

    if (Math.abs(remaining) <= step) this.entity[axis] = this.targetOf(axis);
    else this.entity[axis] += Math.sign(remaining) * step;
    if (this.entity.x === this.targetX && this.entity.y === this.targetY) this.skip(); // 도착
  }

  targetOf(axis) {
    return axis === 'x' ? this.targetX : this.targetY;
  }

  // 목표 위치에 바로 놓고 끝냄
  skip() {
    if (this.entity) {
      this.entity.x = this.targetX;
      this.entity.y = this.targetY;
    }
    this.finished = true;
  }
}

export class MovePlayerAction extends MoveAction {
  findEntity() {
    return this.context.player;
  }
}

export class MoveNPCAction extends MoveAction {
  // 도착하면 facing(기본: 정면) 방향을 보고 섬
  skip() {
    super.skip();
    if (this.entity) this.entity.restFacing = this.params.facing ?? 'down';
  }

  findEntity() {
    const npc = this.context.scene.interactables.find(
      (object) => object.id === this.params.npcId
    );
    if (!npc) console.warn(`컷신: 현재 맵에서 NPC를 찾을 수 없습니다: ${this.params.npcId}`);
    return npc ?? null;
  }
}
=======
// 자동 이동: 플레이어 / NPC를 지정한 칸까지 상/하/좌/우로만 이동 (대각선 없음)
// 데이터: { type: 'movePlayer', to: { col, row }, speed?: 120, instant?: false, first?: 'y' }
//         { type: 'moveNpc', npcId: 'id', to: { col, row }, speed?, instant?, first?, facing?: 'down' }
// first: 꺾어서 가야 할 때 먼저 움직일 방향. 'y'(기본, 상하 먼저) / 'x'(좌우 먼저)
// instant: true면 이동 없이 바로 그 위치에 놓음
// 컷신 중에는 벽/오브젝트 충돌을 확인하지 않으므로, 경로는 데이터에서 비워 둘 것
import { Action } from './action.js';

const DEFAULT_SPEED = 120; // 초당 픽셀

class MoveAction extends Action {
  // 이동시킬 대상(x, y를 가진 객체)을 찾아 반환. 하위 클래스가 구현
  findEntity() {
    return null;
  }

  start() {
    this.entity = this.findEntity();
    if (!this.entity) {
      this.finished = true;
      return;
    }

    const tileSize = this.context.scene.map.tileSize;
    this.targetX = this.params.to.col * tileSize;
    this.targetY = this.params.to.row * tileSize;

    if (this.params.instant) this.skip();
  }

  update(deltaTime) {
    if (this.finished) return;

    // 한 번에 한 축만 움직임: 먼저 갈 축이 끝나면 나머지 축으로 이동
    const step = (this.params.speed ?? DEFAULT_SPEED) * deltaTime;
    const [first, second] = this.params.first === 'x' ? ['x', 'y'] : ['y', 'x'];
    const axis = this.entity[first] !== this.targetOf(first) ? first : second;
    const remaining = this.targetOf(axis) - this.entity[axis];

    if (Math.abs(remaining) <= step) this.entity[axis] = this.targetOf(axis);
    else this.entity[axis] += Math.sign(remaining) * step;
    if (this.entity.x === this.targetX && this.entity.y === this.targetY) this.skip(); // 도착
  }

  targetOf(axis) {
    return axis === 'x' ? this.targetX : this.targetY;
  }

  // 목표 위치에 바로 놓고 끝냄
  skip() {
    if (this.entity) {
      this.entity.x = this.targetX;
      this.entity.y = this.targetY;
    }
    this.finished = true;
  }
}

export class MovePlayerAction extends MoveAction {
  findEntity() {
    return this.context.player;
  }
}

export class MoveNPCAction extends MoveAction {
  // 도착하면 facing(기본: 정면) 방향을 보고 섬
  skip() {
    super.skip();
    if (this.entity) this.entity.restFacing = this.params.facing ?? 'down';
  }

  findEntity() {
    const npc = this.context.scene.interactables.find(
      (object) => object.id === this.params.npcId
    );
    if (!npc) console.warn(`컷신: 현재 맵에서 NPC를 찾을 수 없습니다: ${this.params.npcId}`);
    return npc ?? null;
  }
}
>>>>>>> 64e0876f635e2ed0bbc02738a1b9cb9e39db53f8
