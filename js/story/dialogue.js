// 대화 상태 관리: 어떤 대화의 몇 번째 대사인지 기억
export class DialogueManager {
  constructor(dialogues, dialogueBox) {
    this.dialogues = dialogues;
    this.box = dialogueBox;
    this.lines = null; // 진행 중인 대사 배열 (없으면 null)
    this.index = 0;
  }

  get isActive() {
    return this.lines !== null;
  }

  start(dialogueId) {
    const lines = this.dialogues[dialogueId];
    if (!lines || lines.length === 0) {
      console.warn(`대화를 찾을 수 없습니다: ${dialogueId}`);
      return;
    }

    this.lines = lines;
    this.index = 0;
    this.box.show(this.lines[this.index]);
  }

  update(input) {
    const isNextPressed =
      input.wasPressed('Space') ||
      input.wasPressed('Enter') ||
      input.wasPressed('NumpadEnter');

    if (isNextPressed) this.next();
  }

  next() {
    this.index += 1;

    if (this.index >= this.lines.length) {
      this.end();
      return;
    }

    this.box.show(this.lines[this.index]);
  }

  end() {
    this.lines = null;
    this.index = 0;
    this.box.hide();
  }
}