// 화면 전체를 덮는 막: 페이드(검게/밝게)와 화면 가운데 큰 글자(제목 + 부제목) 표시
// 컷신의 fadeOut / fadeIn / showTitle 동작이 사용함
export class ScreenOverlay {
  constructor(container, events = null) {
    this.opacity = 0; // 0 = 투명(원래 화면), 1 = 완전히 검게

    this.element = document.createElement('div');
    this.element.className = 'screen-overlay';

    this.textElement = document.createElement('div'); // 큰 글자 (제목)
    this.textElement.className = 'screen-overlay-text';

    this.subtitleElement = document.createElement('div'); // 작은 글자 (부제목, 없으면 비어 있음)
    this.subtitleElement.className = 'screen-overlay-subtitle';

    this.element.append(this.textElement, this.subtitleElement);
    container.append(this.element);

    // 컷신이 끝나면 화면이 검게 남지 않도록 원래대로 되돌림 (안전장치)
    events?.on('cutsceneEnded', () => this.reset());
  }

  setOpacity(value) {
    this.opacity = value;
    this.element.style.opacity = String(value);
  }

  // 글자를 보여 줌 (subtitle은 생략 가능, 있으면 아래 줄에 표시)
  showText(text, subtitle = '') {
    this.textElement.textContent = text;
    this.subtitleElement.textContent = subtitle;
    this.textElement.classList.add('visible');
    this.subtitleElement.classList.add('visible');
  }

  hideText() {
    this.textElement.classList.remove('visible');
    this.subtitleElement.classList.remove('visible');
  }

  reset() {
    this.setOpacity(0);
    this.hideText();
  }
}