// 화면 연출: 천천히 검게(fadeOut) / 천천히 밝게(fadeIn) / 화면 가운데에 큰 글자 표시(showTitle)
// 데이터: { type: 'fadeOut', duration: 2 }   duration은 초 (생략하면 1.5초)
//         { type: 'fadeOut', duration: 2, hold: true }   hold: 컷신이 끝나도 검은 화면 유지 (다음 fadeIn까지)
//         { type: 'fadeIn', duration: 2 }
//         { type: 'showTitle', text: '1학년 - 2학기', duration: 2.5 }   (생략하면 2.5초)
import { Action } from './action.js';

const DEFAULT_FADE_SECONDS = 1.5;
const DEFAULT_TITLE_SECONDS = 2.5;

// 부드럽게 시작하고 부드럽게 끝나는 변화 (0 ~ 1)
const smooth = (t) => t * t * (3 - 2 * t);

class FadeAction extends Action {
  // 목표 어두움: 하위 클래스가 정함 (1 = 완전히 검게, 0 = 원래 화면)
  get target() {
    return 0;
  }

  start() {
    this.elapsed = 0;
    this.from = this.context.overlay.opacity;
    this.context.overlay.holdBlack = false;
    if ((this.params.duration ?? DEFAULT_FADE_SECONDS) <= 0) this.skip();
  }

  update(deltaTime) {
    if (this.finished) return;

    this.elapsed += deltaTime;
    const t = Math.min(1, this.elapsed / (this.params.duration ?? DEFAULT_FADE_SECONDS));
    this.context.overlay.setOpacity(this.from + (this.target - this.from) * smooth(t));
    if (t >= 1) this.complete();
  }

  // 건너뛰면 바로 목표 상태로
  skip() {
    this.context.overlay.setOpacity(this.target);
    this.complete();
  }

  complete() {
    // 컷신이 끝나도 검게 유지할지 (fadeOut의 hold 옵션)
    this.context.overlay.holdBlack = this.target === 1 && Boolean(this.params.hold);
    this.finished = true;
  }

  // 중단하면 화면을 원래대로 되돌림 (검게 남지 않게)
  stop() {
    this.context.overlay.reset();
  }
}

export class FadeOutAction extends FadeAction {
  get target() {
    return 1;
  }
}

export class FadeInAction extends FadeAction {
  get target() {
    return 0;
  }
}

export class ShowTitleAction extends Action {
  start() {
    this.elapsed = 0;
    this.context.overlay.showText(this.params.text);
  }

  update(deltaTime) {
    this.elapsed += deltaTime;
    if (this.elapsed >= (this.params.duration ?? DEFAULT_TITLE_SECONDS)) this.skip();
  }

  skip() {
    this.context.overlay.hideText();
    this.finished = true;
  }

  stop() {
    this.context.overlay.hideText();
  }
}