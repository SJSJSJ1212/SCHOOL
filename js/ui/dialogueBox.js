// 대화창 화면 표시만 담당
export class DialogueBox {
  constructor(container) {
    this.element = document.createElement('div');
    this.element.className = 'dialogue-box';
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
    container.append(this.element);
  }

  show(line, choices) {
    this.speakerElement.textContent = line.speaker;
    this.textElement.textContent = line.text;

    const items = choices.map((choice) => {
      const item = document.createElement('li');
      item.textContent = choice.text;
      return item;
    });
    this.choiceList.replaceChildren(...items);
    this.select(0);

    this.hintElement.textContent = choices.length
      ? '↑↓ / W S 선택 · Space / Enter 확정'
      : 'Space / Enter ▼';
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