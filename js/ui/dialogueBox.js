// 대화창 화면 표시만 담당
export class DialogueBox {
  constructor(container) {
    this.element = document.createElement('div');
    this.element.className = 'dialogue-box';
    this.element.hidden = true;

    this.speakerElement = document.createElement('div');
    this.speakerElement.className = 'dialogue-speaker';

    this.textElement = document.createElement('p');

    const hintElement = document.createElement('div');
    hintElement.className = 'dialogue-hint';
    hintElement.textContent = 'Space / Enter ▼';

    this.element.append(this.speakerElement, this.textElement, hintElement);
    container.append(this.element);
  }

  show(line) {
    this.speakerElement.textContent = line.speaker;
    this.textElement.textContent = line.text;
    this.element.hidden = false;
  }

  hide() {
    this.element.hidden = true;
  }
}