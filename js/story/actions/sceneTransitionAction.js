// 맵 이동 (spawn: 도착 위치, 생략하면 그 맵의 playerStart)
// 데이터: { type: 'sceneTransition', mapId: 'id', spawn?: { col, row } }
import { Action } from './action.js';

export class SceneTransitionAction extends Action {
  start() {
    const { scene, player, cutscene } = this.context;

    scene.load(this.params.mapId, this.params.spawn, player);
    cutscene.cameraTarget = null; // 이전 맵의 대상을 가리키지 않게 함
    this.finished = true;
  }
}