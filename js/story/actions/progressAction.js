// 진행 단계 활성화
// 데이터: { type: 'progress', progressId: 'id' }
import { Action } from './action.js';

export class ProgressAction extends Action {
  start() {
    this.context.progress.activate(this.params.progressId);
    this.finished = true;
  }
}