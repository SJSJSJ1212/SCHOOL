// 대화 상태 관리: 현재 대사와 선택지
const MAX_CHOICES = 4;

export class DialogueManager {
  // events: 대화가 끝났을 때 알릴 이벤트 버스 (없어도 동작)
  constructor(dialogues, dialogueBox, events = null) {
    this.dialogues = dialogues;
    this.box = dialogueBox;
    this.events = events;
    this.dialogueId = null;
    this.lines = null; // 진행 중인 대사 배열 (없으면 null)
    this.index = 0;
    this.choices = []; // 현재 대사의 선택지
    this.selectedIndex = 0;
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

    this.dialogueId = dialogueId;
    this.lines = lines;
    this.index = 0;
    this.showCurrentLine();
  }

  // 선택이 확정된 프레임에만 결과를 반환, 그 외에는 null
  update(input) {
    const isConfirmPressed =
      input.wasPressed('Space') ||
      input.wasPressed('Enter') ||
      input.wasPressed('NumpadEnter');

    if (this.choices.length === 0) {
      if (isConfirmPressed) this.next();
      return null;
    }

    if (input.wasPressed('ArrowUp') || input.wasPressed('KeyW')) {
      this.moveSelection(-1);
    }
    if (input.wasPressed('ArrowDown') || input.wasPressed('KeyS')) {
      this.moveSelection(1);
    }

    return isConfirmPressed ? this.confirmChoice() : null;
  }

  showCurrentLine() {
    const line = this.lines[this.index];
    this.choices = (line.choices ?? []).slice(0, MAX_CHOICES);
    this.selectedIndex = 0;
    this.box.show(line, this.choices);
  }

  // 위아래 끝에서는 반대쪽으로 순환
  moveSelection(step) {
    const count = this.choices.length;
    this.selectedIndex = (this.selectedIndex + step + count) % count;
    this.box.select(this.selectedIndex);
  }

  confirmChoice() {
    const choice = this.choices[this.selectedIndex];
    // 결과: 어느 대화에서 무엇을 골랐는지
    const result = { dialogueId: this.dialogueId, value: choice.value };

    if (choice.next) {
      this.end();
      this.start(choice.next);
    } else {
      this.next();
    }

    return result;
  }

  next() {
    this.index += 1;

    if (this.index >= this.lines.length) {
      this.end();
      return;
    }

    this.showCurrentLine();
  }

  end() {
    const endedDialogueId = this.dialogueId;

    this.dialogueId = null;
    this.lines = null;
    this.index = 0;
    this.choices = [];
    this.box.hide();

    // 대화가 끝났음을 알림 (퀘스트 등이 이 이벤트를 듣고 반응)
    this.events?.emit('dialogueEnded', { dialogueId: endedDialogueId });
  }
}