// 짧은 알림: 화면 오른쪽 아래에 잠깐 나타났다 사라짐 (자동 저장 등)
const VISIBLE_MS = 2000;

export class Notice {
  constructor(container) {
    this.element = document.createElement('div');
    this.element.className = 'notice glass';
    this.element.setAttribute('role', 'status');
    container.append(this.element);
    this.timer = null;
  }

  // tone: ''(기본) / 'warning'(주황색)
  show(message, tone = '') {
    this.element.textContent = message;
    this.element.classList.toggle('warning', tone === 'warning');
    this.element.classList.add('visible');

    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.element.classList.remove('visible'), VISIBLE_MS);
  }
}