// 대화창 화면 표시만 담당
import { controlText, isMobile } from '../core/controlMode.js';

export class DialogueBox {
  constructor(container) {
    this.onHover = null; // 선택지에 마우스를 올렸을 때 (index) => {}
    this.onPick = null; // 선택지를 클릭했을 때 (index) => {}
    this.onAdvance = null; // 대화창을 탭했을 때 (모바일)

    this.element = document.createElement('div');
    this.element.className = 'dialogue-box glass glass-strong';
    this.element.hidden = true;

    this.speakerElement = document.createElement('div');
    this.speakerElement.className = 'dialogue-speaker';

    this.textElement = document.createElement('p');

    this.choiceList = document.createElement('ul');
    this.choiceList.className = 'dialogue-choices';

    this.hintElement = document.createElement('div');
    this.hintElement.className = 'dialogue-hint';

    this.element.append(
      this.speakerElement,
      this.textElement,
      this.choiceList,
      this.hintElement
    );
    this.element.addEventListener('click', () => {
      if (isMobile()) this.onAdvance?.();
    });
    container.append(this.element);
  }

  show(line, choices) {
    this.speakerElement.textContent = line.speaker;
    this.textElement.textContent = line.text;

    const items = choices.map((choice, index) => {
      const item = document.createElement('li');
      item.textContent = choice.text;
      // mousemove: 마우스가 가만히 있을 때는 키보드로 고른 항목을 바꾸지 않음
      item.addEventListener('mousemove', () => this.onHover?.(index));
      item.addEventListener('click', () => this.onPick?.(index));
      return item;
    });
    this.choiceList.replaceChildren(...items);
    this.select(0);

    this.hintElement.textContent = choices.length
      ? controlText('↑ ↓ 선택 · Space 확정', '눌러서 선택')
      : controlText('Space', '탭해서 계속');
    this.hintElement.classList.toggle('next', choices.length === 0); // 다음 화살표
    this.element.hidden = false;
  }

  // 선택된 항목 강조
  select(selectedIndex) {
    [...this.choiceList.children].forEach((item, index) => {
      item.classList.toggle('selected', index === selectedIndex);
    });
  }

  hide() {
    this.element.hidden = true;
  }
}