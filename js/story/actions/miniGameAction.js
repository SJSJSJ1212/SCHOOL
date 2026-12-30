// 미니게임 실행: 끝날 때까지 컷신이 기다리고, 결과에 따라 이어질 컷신을 정함
// 데이터: { type: 'miniGame', id: 'yakgwa', onSuccess: '성공했을 때 컷신 id', onFailure: '실패했을 때 컷신 id' }
// (onSuccess / onFailure는 생략 가능, 지정한 컷신은 이 Action 바로 뒤에 이어서 재생됨)
import { Action } from './action.js';

export class MiniGameAction extends Action {
  start() {
    const started = this.context.minigames.start(this.params.id, (success) => this.onResult(success));
    if (!started) this.finished = true; // 없는 미니게임이면 바로 넘어감
  }

  onResult(success) {
    const nextId = success ? this.params.onSuccess : this.params.onFailure;
    const { cutscene } = this.context;
    const steps = nextId ? cutscene.cutscenes[nextId] : null;

    if (nextId && !steps) console.warn(`미니게임 결과 컷신을 찾을 수 없습니다: ${nextId}`);
    if (steps) cutscene.insertAfter(this, steps);
    this.finished = true;
  }

  // 컷신을 건너뛰면 미니게임은 실패/성공 없이 취소됨 (보상도 없음)
  skip() {
    this.context.minigames.cancel();
    this.finished = true;
  }

  stop() {
    this.context.minigames.cancel();
  }
}