// 화면 전체를 덮는 막: 페이드(검게/밝게)와 화면 가운데 큰 글자 표시
// 컷신의 fadeOut / fadeIn / showTitle 동작이 사용함
export class ScreenOverlay {
  constructor(container, events = null) {
    this.opacity = 0; // 0 = 투명(원래 화면), 1 = 완전히 검게

    this.element = document.createElement('div');
    this.element.className = 'screen-overlay';

    this.textElement = document.createElement('div');
    this.textElement.className = 'screen-overlay-text';

    this.element.append(this.textElement);
    container.append(this.element);

    // 컷신이 끝나면 화면이 검게 남지 않도록 원래대로 되돌림 (안전장치)
    events?.on('cutsceneEnded', () => this.reset());
  }

  setOpacity(value) {
    this.opacity = value;
    this.element.style.opacity = String(value);
  }

  showText(text) {
    this.textElement.textContent = text;
    this.textElement.classList.add('visible');
  }

  hideText() {
    this.textElement.classList.remove('visible');
  }

  reset() {
    this.setOpacity(0);
    this.hideText();
  }
}