// 화면 연출: 천천히 덮기(fadeOut) / 천천히 밝게(fadeIn) / 화면 가운데에 큰 글자 표시(showTitle)
// 데이터: { type: 'fadeOut', duration: 2 }   duration은 초 (생략하면 1.5초)
//         { type: 'fadeOut', duration: 2, color: 'white' }   color: 'black'(기본) / 'white'. 이미 덮여 있으면 색이 서서히 바뀜
//         { type: 'fadeOut', duration: 2, hold: true }   hold: 컷신이 끝나도 막을 유지 (다음 fadeIn까지)
//         { type: 'fadeIn', duration: 2 }
//         { type: 'showTitle', text: '1학년 - 2학기', subtitle: '<축제 시즌>', duration: 3, color: '#000000' }
//           subtitle, color(글자색), label(제목 위의 작은 글자, 예: 'Chapter 1')은 생략 가능, duration은 생략하면 2.5초
import { Action } from './action.js';

const DEFAULT_FADE_SECONDS = 1.5;
const DEFAULT_TITLE_SECONDS = 2.5;

// 부드럽게 시작하고 부드럽게 끝나는 변화 (0 ~ 1)
const smooth = (t) => t * t * (3 - 2 * t);

class FadeAction extends Action {
  // 목표 어두움: 하위 클래스가 정함 (1 = 완전히 덮음, 0 = 원래 화면)
  get target() {
    return 0;
  }

  start() {
    const { overlay } = this.context;

    this.elapsed = 0;
    this.from = overlay.opacity;
    this.shadeFrom = overlay.shade;
    // 목표 색: color를 지정했으면 그 색, fadeOut이면 검정, fadeIn이면 지금 색 그대로
    if (this.params.color === 'white') this.shadeTo = 1;
    else if (this.params.color === 'black') this.shadeTo = 0;
    else this.shadeTo = this.target === 1 ? 0 : this.shadeFrom;

    overlay.holdBlack = false;
    // 막이 보이지 않을 때는 색을 바로 정함 (회색으로 번지지 않게)
    if (overlay.opacity === 0) {
      overlay.setShade(this.shadeTo);
      this.shadeFrom = this.shadeTo;
    }
    if ((this.params.duration ?? DEFAULT_FADE_SECONDS) <= 0) this.skip();
  }

  update(deltaTime) {
    if (this.finished) return;

    const { overlay } = this.context;
    this.elapsed += deltaTime;
    const t = Math.min(1, this.elapsed / (this.params.duration ?? DEFAULT_FADE_SECONDS));
    const eased = smooth(t);
    overlay.setOpacity(this.from + (this.target - this.from) * eased);
    overlay.setShade(this.shadeFrom + (this.shadeTo - this.shadeFrom) * eased);
    if (t >= 1) this.complete();
  }

  // 건너뛰면 바로 목표 상태로
  skip() {
    const { overlay } = this.context;
    overlay.setOpacity(this.target);
    overlay.setShade(this.shadeTo);
    this.complete();
  }

  complete() {
    // 컷신이 끝나도 막을 유지할지 (fadeOut의 hold 옵션)
    this.context.overlay.holdBlack = this.target === 1 && Boolean(this.params.hold);
    this.finished = true;
  }

  // 중단하면 화면을 원래대로 되돌림 (막이 남지 않게)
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
    const { text, subtitle, color, label } = this.params;
    this.context.overlay.showText(text, subtitle, color, label);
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