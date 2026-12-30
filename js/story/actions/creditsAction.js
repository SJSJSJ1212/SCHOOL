// 크레딧: 검은 화면 위에서 data/credits.js 내용이 천천히 위로 스크롤됨 (끝나면 완료, 건너뛰기 가능)
// 데이터: { type: 'credits' }
import { Action } from './action.js';
import { credits } from '../../data/credits.js';

const SCROLL_SCREENS_PER_SECOND = 0.1; // 1초에 화면 높이의 10%씩 올라감

export class CreditsAction extends Action {
  start() {
    const container = this.context.overlay.element.parentElement;

    this.root = document.createElement('div');
    Object.assign(this.root.style, { position: 'absolute', inset: '0', overflow: 'hidden', background: '#000', zIndex: '50' });

    this.content = document.createElement('div');
    Object.assign(this.content.style, {
      position: 'absolute', left: '0', right: '0', top: '0', textAlign: 'center',
      color: '#ffffff', lineHeight: '1.7', fontSize: `${container.clientWidth * 0.035}px`,
    });

    for (const section of credits) {
      if (section.heading) {
        const heading = document.createElement('div');
        heading.textContent = section.heading;
        Object.assign(heading.style, {
          color: '#fde68a', fontWeight: 'bold', marginTop: '2.4em',
          fontSize: section.big ? '2em' : '1.1em',
        });
        this.content.append(heading);
      }
      for (const line of section.lines ?? []) {
        const row = document.createElement('div');
        row.textContent = line;
        this.content.append(row);
      }
    }

    this.root.append(this.content);
    container.append(this.root);

    this.y = container.clientHeight; // 화면 아래에서 시작
    this.speed = container.clientHeight * SCROLL_SCREENS_PER_SECOND;
    this.apply();
  }

  apply() {
    this.content.style.transform = `translateY(${this.y}px)`;
  }

  update(deltaTime) {
    this.y -= this.speed * deltaTime;
    this.apply();
    // 마지막 줄이 화면 위로 모두 사라지면 끝
    if (this.y + this.content.offsetHeight < 0) this.skip();
  }

  skip() {
    this.remove();
    this.finished = true;
  }

  stop() {
    this.remove();
  }

  remove() {
    this.root?.remove();
    this.root = null;
  }
}