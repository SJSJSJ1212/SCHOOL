// 카메라가 대상을 따라가게 하고, 지정한 시간(초) 동안 대기
// 데이터: { type: 'cameraFocus', target: ..., duration: 1.5 }
//   target: 'player'  플레이어 (기본 상태로 되돌림)
//           { npcId: 'id' }  현재 맵의 NPC/오브젝트 (움직이면 계속 따라감)
//           { col, row }  맵의 한 칸
// duration 이 지나도 다음 cameraFocus가 나오거나 컷신이 끝날 때까지 대상을 계속 따라감
import { Action } from './action.js';

export class CameraFocusAction extends Action {
  start() {
    this.elapsed = 0;

    const target = this.resolveTarget();
    if (target === undefined) {
      console.warn('컷신: 카메라 대상을 찾을 수 없습니다.', this.params.target);
      this.finished = true;
      return;
    }

    // null이면 Game이 플레이어를 따라감
    this.context.cutscene.cameraTarget = target;
    if ((this.params.duration ?? 0) <= 0) this.finished = true;
  }

  update(deltaTime) {
    this.elapsed += deltaTime;
    if (this.elapsed >= this.params.duration) this.finished = true;
  }

  // 플레이어는 null, 못 찾으면 undefined, 그 외에는 x, y, width, height를 가진 객체
  resolveTarget() {
    const { target } = this.params;
    if (target === 'player') return null;

    if (target.npcId) {
      return this.context.scene.interactables.find((object) => object.id === target.npcId);
    }

    const size = this.context.scene.map.tileSize;
    return { x: target.col * size, y: target.row * size, width: size, height: size };
  }
}