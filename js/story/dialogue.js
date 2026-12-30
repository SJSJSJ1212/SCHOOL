// 대화 상태 관리: 현재 대사와 선택지
import { formatText } from './textFormat.js';
import { audio } from '../audio/audioManager.js';

const MAX_CHOICES = 4;

export class DialogueManager {
  // events: 대화가 끝났을 때 알릴 이벤트 버스 (없어도 동작)
  // getVariables: 대사의 {변수}를 바꿀 값을 돌려주는 함수 (예: () => ({ playerName: '철수' }))
  constructor(dialogues, dialogueBox, events = null, getVariables = () => ({})) {
    this.dialogues = dialogues;
    this.box = dialogueBox;
    this.events = events;
    this.getVariables = getVariables;
    this.dialogueId = null;
    this.lines = null; // 진행 중인 대사 배열 (없으면 null)
    this.index = 0;
    this.choices = []; // 현재 대사의 선택지
    this.selectedIndex = 0;

    // 마우스: 올리면 선택이 옮겨 가고, 클릭하면 다음 update()에서 확정됨
    this.clicked = false;
    this.box.onHover = (index) => this.setSelection(index);
    this.box.onPick = (index) => {
      this.setSelection(index);
      this.clicked = true;
    };
    // 선택지가 있을 때는 선택지를 직접 골라야 하므로 대화창 탭은 무시
    this.box.onAdvance = () => {
      if (this.choices.length === 0) this.clicked = true;
    };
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
      if (isConfirmPressed || this.clicked) this.next();
      return null;
    }

    if (input.wasPressed('ArrowUp') || input.wasPressed('KeyW')) {
      this.moveSelection(-1);
    }
    if (input.wasPressed('ArrowDown') || input.wasPressed('KeyS')) {
      this.moveSelection(1);
    }

    return isConfirmPressed || this.clicked ? this.confirmChoice() : null;
  }

  showCurrentLine() {
    const line = this.lines[this.index];
    this.choices = (line.choices ?? []).slice(0, MAX_CHOICES);
    this.selectedIndex = 0;
    this.clicked = false;

    // 화면에 보여줄 때만 {변수}를 바꿈 (원본 대화 데이터는 그대로)
    const variables = this.getVariables();
    this.box.show(
      {
        ...line,
        speaker: formatText(line.speaker, variables),
        text: formatText(line.text, variables),
      },
      this.choices.map((choice) => ({ ...choice, text: formatText(choice.text, variables) }))
    );
  }

  // 위아래 끝에서는 반대쪽으로 순환
  moveSelection(step) {
    const count = this.choices.length;
    this.setSelection((this.selectedIndex + step + count) % count);
  }

  setSelection(index) {
    if (index === this.selectedIndex) return;
    this.selectedIndex = index;
    this.box.select(index);
  }

  confirmChoice() {
    const choice = this.choices[this.selectedIndex];
    // 결과: 어느 대화에서 무엇을 골랐는지 (choice: 선택지 원본 데이터)
    const result = { dialogueId: this.dialogueId, value: choice.value, choice };

    audio.playSe('choice');
    if (choice.next) {
      this.end();
      this.start(choice.next);
    } else {
      this.advance();
    }

    return result;
  }

  // 대사 넘기기 (소리가 남)
  next() {
    audio.playSe('dialogue_next');
    this.advance();
  }

  advance() {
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