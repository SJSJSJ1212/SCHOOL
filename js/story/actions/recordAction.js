// 스토리 결과 기록 (저장까지 함께 처리). 이후 스토리에서 꺼내 쓸 수 있음
// 데이터: { type: 'setRecord', key: 'midterm', value: { tutor: 'seongju', score: 100 } }
import { Action } from './action.js';

export class SetRecordAction extends Action {
  start() {
    const { playerData, saveManager } = this.context;

    playerData.records[this.params.key] = this.params.value;
    saveManager.savePlayer(playerData);
    this.finished = true;
  }
}