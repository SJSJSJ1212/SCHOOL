// 약과 만들기: 화면에 나오는 재료의 키를 제한 시간 안에 누르기 (총 6번, 실수는 2번까지)
import { MiniGame, drawPanel, drawResult } from './miniGame.js';

const INGREDIENTS = [
  { label: '밀가루', code: 'KeyA', key: 'A' },
  { label: '참기름', code: 'KeyS', key: 'S' },
  { label: '꿀', code: 'KeyD', key: 'D' },
  { label: '생강즙', code: 'KeyF', key: 'F' },
];
const ROUNDS = 6; // 넣어야 하는 재료 수
const SECONDS_PER_ROUND = 3.5; // 한 재료당 제한 시간
const MAX_MISTAKES = 2; // 이보다 많이 틀리면 실패

export class YakgwaGame extends MiniGame {
  constructor() {
    super();
    this.round = 0;
    this.mistakes = 0;
    this.timeLeft = SECONDS_PER_ROUND;
    this.current = this.pickIngredient();
  }

  pickIngredient() {
    return INGREDIENTS[Math.floor(Math.random() * INGREDIENTS.length)];
  }

  update(deltaTime, input) {
    if (this.updateResult(deltaTime)) return;

    this.timeLeft -= deltaTime;
    const pressed = INGREDIENTS.find((item) => input.wasPressed(item.code));

    if (pressed) this.answer(pressed === this.current);
    else if (this.timeLeft <= 0) this.answer(false); // 시간 초과도 실수
  }

  answer(correct) {
    if (!correct) this.mistakes += 1;
    this.round += 1;
    this.timeLeft = SECONDS_PER_ROUND;
    this.current = this.pickIngredient();

    if (this.mistakes > MAX_MISTAKES) this.end(false);
    else if (this.round >= ROUNDS) this.end(true);
  }

  render(ctx, width, height) {
    drawPanel(ctx, width, height, '약과 만들기', '화면에 나온 재료의 키를 누르세요 (A S D F)');

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '18px sans-serif';
    ctx.fillText(`${Math.min(this.round + 1, ROUNDS)} / ${ROUNDS}   실수 ${this.mistakes} / ${MAX_MISTAKES}`, width / 2, 100);

    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 56px sans-serif';
    ctx.fillText(this.current.label, width / 2, height / 2 - 10);
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText(`[ ${this.current.key} ]`, width / 2, height / 2 + 50);

    // 남은 시간 막대
    const barWidth = 360;
    ctx.fillStyle = '#374151';
    ctx.fillRect((width - barWidth) / 2, height / 2 + 90, barWidth, 14);
    ctx.fillStyle = '#facc15';
    ctx.fillRect((width - barWidth) / 2, height / 2 + 90, barWidth * Math.max(0, this.timeLeft / SECONDS_PER_ROUND), 14);

    drawResult(ctx, width, height, this.result);
  }
}