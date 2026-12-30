// 약과 만들기: 화면에 나오는 재료의 키를 제한 시간 안에 누르기 (총 6번, 실수는 2번까지)
import { controlText, isMobile } from '../core/controlMode.js';
import { MiniGame, drawPanel, drawStatus, drawResult } from './miniGame.js';
import { COLORS, font, fillRound } from '../ui/theme.js';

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
    this.touchKeys = INGREDIENTS;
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
    drawPanel(ctx, width, height, '약과 만들기', controlText('화면에 나온 재료의 키를 누르세요 (A S D F)', '화면에 나온 재료의 버튼을 누르세요'));

    drawStatus(ctx, width, `${Math.min(this.round + 1, ROUNDS)} / ${ROUNDS}   실수 ${this.mistakes} / ${MAX_MISTAKES}`);

    // 재료 이름과 눌러야 할 키
    ctx.textAlign = 'center';
    ctx.fillStyle = COLORS.ink;
    ctx.font = font(48, 800);
    ctx.fillText(this.current.label, width / 2, height / 2 - 30);
    if (!isMobile()) {
      fillRound(ctx, width / 2 - 32, height / 2, 64, 64, 12, COLORS.blue);
      ctx.fillStyle = '#ffffff';
      ctx.font = font(34, 700);
      ctx.fillText(this.current.key, width / 2, height / 2 + 44);
    }

    // 남은 시간 막대
    const barWidth = 360;
    const barX = (width - barWidth) / 2;
    const timeRatio = Math.max(0, this.timeLeft / SECONDS_PER_ROUND);
    fillRound(ctx, barX, height / 2 + 94, barWidth, 12, 6, COLORS.track);
    fillRound(ctx, barX, height / 2 + 94, barWidth * timeRatio, 12, 6, timeRatio < 0.3 ? COLORS.orange : COLORS.blue);

    drawResult(ctx, width, height, this.result);
  }
}