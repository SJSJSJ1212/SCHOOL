// 지정한 시간(초) 동안 대기
// 데이터: { type: 'wait', duration: 1 }
import { Action } from './action.js';

export class WaitAction extends Action {
  start() {
    this.elapsed = 0;
    if ((this.params.duration ?? 0) <= 0) this.finished = true;
  }

  update(deltaTime) {
    this.elapsed += deltaTime;
    if (this.elapsed >= this.params.duration) this.finished = true;
  }
}