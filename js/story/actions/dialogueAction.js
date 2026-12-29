// 대화 재생: 대화가 끝나면 완료
// 데이터: { type: 'dialogue', dialogueId: 'id' }
// 대화 진행(Space/Enter)은 Game이 DialogueManager로 처리함
import { Action } from './action.js';

export class DialogueAction extends Action {
  start() {
    this.context.dialogue.start(this.params.dialogueId);
    // 대화를 찾지 못해 시작되지 않았다면 바로 끝냄
    if (!this.context.dialogue.isActive) this.finished = true;
  }

  update() {
    if (!this.context.dialogue.isActive) this.finished = true;
  }

  skip() {
    this.endDialogue();
    this.finished = true;
  }

  stop() {
    this.endDialogue();
  }

  endDialogue() {
    if (this.context.dialogue.isActive) this.context.dialogue.end();
  }
}