// 화면 전체를 덮는 막: 페이드(검게/밝게/하얗게)와 화면 가운데 큰 글자(작은 머리글 + 제목 + 부제목) 표시
// 컷신의 fadeOut / fadeIn / showTitle 동작이 사용함
export class ScreenOverlay {
  constructor(container, events = null) {
    this.opacity = 0; // 0 = 투명(원래 화면), 1 = 완전히 덮음
    this.shade = 0; // 막의 밝기: 0 = 검정, 1 = 하양
    this.holdBlack = false; // true면 컷신이 끝나도 막을 유지 (챕터 끝 암전용)

    this.element = document.createElement('div');
    this.element.className = 'screen-overlay';

    this.labelElement = document.createElement('div'); // 제목 위의 작은 글자 (예: Chapter 1, 없으면 비어 있음)
    this.labelElement.className = 'screen-overlay-label';

    this.textElement = document.createElement('div'); // 큰 글자 (제목)
    this.textElement.className = 'screen-overlay-text';

    this.subtitleElement = document.createElement('div'); // 작은 글자 (부제목, 없으면 비어 있음)
    this.subtitleElement.className = 'screen-overlay-subtitle';

    this.element.append(this.labelElement, this.textElement, this.subtitleElement);
    container.append(this.element);

    // 컷신이 끝나면 화면이 검게 남지 않도록 원래대로 되돌림 (안전장치, 단 holdBlack이면 유지)
    events?.on('cutsceneEnded', () => {
      if (!this.holdBlack) this.reset();
    });
  }

  setOpacity(value) {
    this.opacity = value;
    this.element.style.opacity = String(value);
  }

  // 막의 색: 0 = 검정, 1 = 하양 (그 사이는 회색으로 부드럽게 변함)
  setShade(value) {
    this.shade = value;
    const level = Math.round(value * 255);
    this.element.style.background = `rgb(${level}, ${level}, ${level})`;
  }

  // 글자를 보여 줌 (subtitle은 생략 가능, 있으면 아래 줄에 표시 / color: 글자색, 생략하면 기본색 / label: 제목 위의 작은 글자)
  showText(text, subtitle = '', color = '', label = '') {
    this.labelElement.textContent = label;
    this.textElement.textContent = text;
    this.subtitleElement.textContent = subtitle;
    this.textElement.style.color = color;
    this.subtitleElement.style.color = color;
    for (const element of this.textParts()) element.classList.add('visible');
  }

  hideText() {
    for (const element of this.textParts()) element.classList.remove('visible');
  }

  textParts() {
    return [this.labelElement, this.textElement, this.subtitleElement];
  }

  reset() {
    this.holdBlack = false;
    this.setOpacity(0);
    this.setShade(0);
    this.hideText();
  }
}