// 조작 방식 고르기: 게임을 처음 켰을 때 한 번 물어봄 (이후에는 설정 창에서 바꿈)
import { createElement } from './modal.js';
import { looksLikeMobile } from '../core/controlMode.js';

const OPTIONS = [
  { value: 'mobile', label: '📱 모바일', description: '조이스틱과 버튼' },
  { value: 'pc', label: '💻 컴퓨터', description: '키보드와 마우스' },
];

const STEP_KEYS = { ArrowLeft: -1, ArrowUp: -1, KeyA: -1, KeyW: -1, ArrowRight: 1, ArrowDown: 1, KeyD: 1, KeyS: 1 };

export class ControlSelectScreen {
  constructor(container) {
    this.container = container;
  }

  // 화면을 보여 주고, 고른 조작 방식('mobile' 또는 'pc')을 돌려줌
  ask() {
    const screen = createElement('div', 'title-screen control-select');
    const row = createElement('div', 'control-options');
    const buttons = OPTIONS.map(({ label, description }) => {
      const button = createElement('button', 'button');
      button.type = 'button';
      button.append(createElement('span', 'control-label', label), createElement('span', 'control-description', description));
      return button;
    });
    row.append(...buttons);
    screen.append(
      createElement('h2', 'control-title', '어떤 기기로 플레이하나요?'),
      row,
      createElement('p', 'control-note', '나중에 설정에서 바꿀 수 있습니다.')
    );
    this.container.append(screen);

    return new Promise((resolve) => {
      let index = 0;
      const select = (next) => {
        index = next;
        buttons.forEach((button, i) => button.classList.toggle('selected', i === index));
      };
      const finish = (i) => {
        document.removeEventListener('keydown', handleKey);
        screen.remove();
        resolve(OPTIONS[i].value);
      };
      const handleKey = (event) => {
        const step = STEP_KEYS[event.code];
        if (step) select((index + step + buttons.length) % buttons.length);
        else if (['Enter', 'NumpadEnter', 'Space', 'KeyE'].includes(event.code) && !event.repeat) finish(index);
        else return;
        event.preventDefault();
      };

      buttons.forEach((button, i) => {
        button.addEventListener('mouseenter', () => select(i));
        button.addEventListener('click', () => finish(i));
      });
      document.addEventListener('keydown', handleKey);
      select(looksLikeMobile() ? 0 : 1); // 지금 기기에 맞는 쪽을 먼저 골라 둠
    });
  }
}
