// 자동 이동: 플레이어 / NPC를 지정한 칸까지 직선으로 이동
// 데이터: { type: 'movePlayer', to: { col, row }, speed?: 120, instant?: false }
//         { type: 'moveNpc', npcId: 'id', to: { col, row }, speed?, instant? }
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

    const dx = this.targetX - this.entity.x;
    const dy = this.targetY - this.entity.y;
    const distance = Math.hypot(dx, dy);
    const step = (this.params.speed ?? DEFAULT_SPEED) * deltaTime;

    if (distance <= step) {
      this.skip(); // 도착
      return;
    }
    this.entity.x += (dx / distance) * step;
    this.entity.y += (dy / distance) * step;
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
  findEntity() {
    const npc = this.context.scene.interactables.find(
      (object) => object.id === this.params.npcId
    );
    if (!npc) console.warn(`컷신: 현재 맵에서 NPC를 찾을 수 없습니다: ${this.params.npcId}`);
    return npc ?? null;
  }
}