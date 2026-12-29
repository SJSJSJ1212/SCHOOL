// 퀘스트 시작 / 완료
// 데이터: { type: 'questStart', questId: 'id' }, { type: 'questComplete', questId: 'id' }
import { Action } from './action.js';

export class QuestStartAction extends Action {
  start() {
    this.context.quests.start(this.params.questId);
    this.finished = true;
  }
}

export class QuestCompleteAction extends Action {
  start() {
    this.context.quests.complete(this.params.questId);
    this.finished = true;
  }
}