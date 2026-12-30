// 컷신 관리: Action 목록을 순서대로 실행 (Action의 종류는 알 필요 없음)
// 이벤트: cutsceneStarted / cutsceneEnded (payload: { cutsceneId })
import { actionTypes } from './actions/actionTypes.js';

export class CutsceneManager {
  // systems: Action이 사용할 시스템 모음, cutscenes: 컷신 id -> 데이터 배열
  constructor(systems, cutscenes) {
    this.cutscenes = cutscenes;
    this.context = { ...systems, cutscene: this };

    this.id = null;
    this.actions = [];
    this.index = 0;
    this.current = null; // 지금 실행 중인 Action
    this.cameraTarget = null; // 컷신 중 카메라가 따라갈 대상 (null이면 플레이어)
    this.skipping = false; // 건너뛰는 중인지 (효과음처럼 건너뛸 때 내면 안 되는 Action이 확인함)

    // 시작할 때 모든 컷신 데이터를 검사해서 작성 실수를 바로 알려 줌
    for (const [id, steps] of Object.entries(cutscenes)) {
      this.validate(id, steps);
    }
  }

  isPlaying() {
    return this.current !== null;
  }

  // 컷신 id 또는 데이터 배열을 받아 재생
  play(cutscene) {
    const id = typeof cutscene === 'string' ? cutscene : null;
    const steps = id ? this.cutscenes[id] : cutscene;
    if (!steps) {
      console.warn(`컷신을 찾을 수 없습니다: ${cutscene}`);
      return false;
    }
    if (this.isPlaying()) this.stop();

    this.validate(id ?? '직접 전달', steps);
    this.actions = steps.map(
      ({ type, ...params }) => new actionTypes[type](params, this.context)
    );
    if (this.actions.length === 0) return false;

    this.id = id;
    this.index = 0;
    this.current = this.actions[0];
    this.context.events?.emit('cutsceneStarted', { cutsceneId: id });

    this.current.start();
    this.settle();
    return true;
  }

  update(deltaTime) {
    if (!this.isPlaying()) return;

    this.current.update(deltaTime);
    this.settle();
  }

  // 컷신을 건너뜀: 남은 Action의 최종 결과를 모두 적용하고 끝냄 (미니게임이 나오면 거기서 멈춤)
  skip() {
    if (!this.isPlaying()) return;

    this.skipping = true;
    try {
      this.current.skip();
      for (let i = this.index + 1; i < this.actions.length; i++) {
        this.actions[i].start();
        // 미니게임(시험, 요리대회)은 건너뛰지 않고 여기서 멈춰 직접 플레이하게 함 (건너뛰면 다음 이야기로 이어지지 않음)
        if (this.context.minigames?.isActive) {
          this.index = i;
          this.current = this.actions[i];
          return;
        }
        this.actions[i].skip();
      }
      this.finish();
    } finally {
      this.skipping = false;
    }
  }

  // 실행 중인 컷신에서 지정한 Action 바로 뒤에 새 Action들을 끼워 넣음 (branch 동작이 호출함)
  insertAfter(action, steps) {
    this.validate('끼워 넣기', steps);
    const newActions = steps.map(
      ({ type, ...params }) => new actionTypes[type](params, this.context)
    );
    this.actions.splice(this.actions.indexOf(action) + 1, 0, ...newActions);
  }

  // 컷신을 중단: 남은 Action의 결과는 적용하지 않음
  stop() {
    if (!this.isPlaying()) return;

    this.current.stop();
    this.finish();
  }

  // 끝난 Action은 넘기고 다음 Action을 시작
  // (바로 끝나는 Action은 같은 프레임에 연속으로 처리됨)
  settle() {
    while (this.current && this.current.isFinished()) {
      this.index += 1;
      const next = this.actions[this.index];
      if (!next) {
        this.finish();
        return;
      }
      this.current = next;
      next.start();
    }
  }

  // 정리하고 원래 상태로 복구 (카메라는 플레이어를 다시 따라감)
  finish() {
    const id = this.id;

    this.id = null;
    this.actions = [];
    this.index = 0;
    this.current = null;
    this.cameraTarget = null;

    this.context.events?.emit('cutsceneEnded', { cutsceneId: id });
  }

  validate(id, steps) {
    if (!Array.isArray(steps)) {
      throw new Error(`[컷신 ${id}] 데이터는 배열이어야 합니다.`);
    }
    steps.forEach((step, index) => {
      if (!actionTypes[step.type]) {
        throw new Error(`[컷신 ${id}] ${index + 1}번째 항목의 알 수 없는 type: ${step.type}`);
      }
    });
  }
}