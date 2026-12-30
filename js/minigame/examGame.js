// 시험 미니게임: 4지선다 문제를 한 문제씩 풀고, 합격 여부를 판정해서 기록으로 남김
// 시험 데이터(문제, 합격 기준)는 생성할 때 받음 -> data/exams/ 참고
// game.record = { passed, score, total } 를 컷신의 miniGame 동작(recordKey)이 저장 기록에 넣어 줌
// 결과: 합격이면 success = true (컷신의 onSuccess), 불합격이면 false (onFailure)
import { controlText } from '../core/controlMode.js';
import { MiniGame, drawPanel, drawStatus } from './miniGame.js';
import { COLORS, font, fillRound } from '../ui/theme.js';

const INPUT_GUARD_SECONDS = 0.3; // 시작/전환 직후 잘못 눌리는 것을 막는 시간
const CONFIRM_KEYS = ['Enter', 'Space', 'KeyE'];
const CHOICE_STEP = 56; // 선택지 사이의 세로 간격
const CHOICE_HEIGHT = 46;
const DIGIT_KEYS = ['Digit1', 'Digit2', 'Digit3', 'Digit4'];

// 글자 수 기준으로 줄을 나눔 (한글은 띄어쓰기가 없어도 줄바꿈 가능)
function wrapText(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const char of text) {
    if (ctx.measureText(line + char).width > maxWidth && line) {
      lines.push(line);
      line = char;
    } else {
      line += char;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export class ExamGame extends MiniGame {
  constructor(exam) {
    super();
    this.exam = exam;

    const pool = [...exam.questions];
    if (exam.shuffle) pool.sort(() => Math.random() - 0.5);
    this.questions = pool.slice(0, exam.questionCount);

    this.phase = 'question'; // 'question' -> 'result'
    this.index = 0; // 지금 풀고 있는 문제 번호
    this.selected = 0; // 커서가 있는 선택지
    this.score = 0;
    this.passed = false;
    this.record = null;
    this.guard = INPUT_GUARD_SECONDS;
    this.touchActionLabel = '선택';
    this.choiceTop = 0; // 선택지가 그려진 위치 (탭한 선택지를 찾는 데 사용)
  }

  update(deltaTime, input) {
    if (this.guard > 0) {
      this.guard -= deltaTime;
      return;
    }

    if (this.phase === 'question') this.handleQuestion(input);
    else this.handleResult(input);
  }

  handleQuestion(input) {
    const choiceCount = this.questions[this.index].choices.length;

    if (input.wasPressed('ArrowUp') || input.wasPressed('KeyW')) {
      this.selected = (this.selected - 1 + choiceCount) % choiceCount;
    }
    if (input.wasPressed('ArrowDown') || input.wasPressed('KeyS')) {
      this.selected = (this.selected + 1) % choiceCount;
    }

    // 숫자 키는 바로 선택
    const digit = DIGIT_KEYS.findIndex((code, i) => i < choiceCount && input.wasPressed(code));
    if (digit >= 0) {
      this.choose(digit);
    } else if (CONFIRM_KEYS.some((code) => input.wasPressed(code))) {
      this.choose(this.selected);
    }
  }

  // 선택지를 직접 탭해서 고름. 결과 화면에서는 아무 곳이나 탭하면 계속
  tap(x, y) {
    if (this.guard > 0) return;
    if (this.phase === 'result') {
      this.finishResult();
      return;
    }
    const index = Math.floor((y - this.choiceTop) / CHOICE_STEP);
    const inside = y - this.choiceTop - index * CHOICE_STEP <= CHOICE_HEIGHT;
    if (inside && index >= 0 && index < this.questions[this.index].choices.length) this.choose(index);
  }

  choose(choiceIndex) {
    if (choiceIndex === this.questions[this.index].answer) this.score += 1;

    this.index += 1;
    this.selected = 0;
    if (this.index >= this.questions.length) this.finishExam();
  }

  // 모든 문제를 풀면 합격 여부를 정하고 결과 화면으로
  finishExam() {
    this.passed = this.score >= this.exam.passScore;
    this.record = { passed: this.passed, score: this.score, total: this.questions.length };
    this.phase = 'result';
    this.guard = INPUT_GUARD_SECONDS;
  }

  handleResult(input) {
    if (CONFIRM_KEYS.some((code) => input.wasPressed(code))) this.finishResult();
  }

  finishResult() {
    this.success = this.passed;
    this.finished = true;
  }

  render(ctx, width, height) {
    const hint = this.phase === 'question'
      ? controlText('1~4 또는 ↑ ↓ 로 고르고 Enter / Space로 확정', '답을 탭하세요')
      : controlText('Space를 눌러 계속', '탭해서 계속');
    drawPanel(ctx, width, height, this.exam.title, hint);

    if (this.phase === 'question') this.renderQuestion(ctx, width);
    else this.renderResult(ctx, width, height);
  }

  renderQuestion(ctx, width) {
    const question = this.questions[this.index];

    drawStatus(ctx, width, `${this.index + 1} / ${this.questions.length}`, 88);

    // 문제
    ctx.textAlign = 'left';
    ctx.fillStyle = COLORS.ink;
    ctx.font = font(19, 700);
    const lines = wrapText(ctx, question.question, width - 120);
    lines.forEach((line, i) => ctx.fillText(line, 60, 134 + i * 28));

    // 선택지
    const top = 134 + lines.length * 28 + 14;
    this.choiceTop = top;
    question.choices.forEach((choice, i) => {
      const y = top + i * CHOICE_STEP;
      const isSelected = i === this.selected;
      fillRound(ctx, 60, y, width - 120, CHOICE_HEIGHT, 9, isSelected ? COLORS.blueSoft : COLORS.item);
      if (isSelected) fillRound(ctx, 60, y, 4, CHOICE_HEIGHT, [9, 0, 0, 9], COLORS.blue); // 선택 중인 항목의 파란색 포인트
      ctx.fillStyle = isSelected ? COLORS.blue : COLORS.ink;
      ctx.font = font(16, isSelected ? 600 : 500);
      const choiceLines = wrapText(ctx, `${i + 1}. ${choice}`, width - 150);
      choiceLines.slice(0, 2).forEach((line, j) => ctx.fillText(line, 76, y + (choiceLines.length > 1 ? 19 : 29) + j * 20));
    });
  }

  renderResult(ctx, width, height) {
    ctx.textAlign = 'center';
    ctx.fillStyle = COLORS.ink;
    ctx.font = font(26, 700);
    ctx.fillText(`정답 : ${this.score} / ${this.questions.length}`, width / 2, height / 2 - 20);

    ctx.fillStyle = this.passed ? COLORS.green : COLORS.red;
    ctx.font = font(44, 800);
    ctx.fillText(this.passed ? '✓ 합격' : '불합격', width / 2, height / 2 + 50);
  }
}