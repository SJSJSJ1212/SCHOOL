// 떡꼬치 만들기: 주문에 나온 재료를 왼쪽부터 순서대로 꽂기 (꼬치 5개, 실수는 2번까지)
import { controlText, isMobile } from '../core/controlMode.js';
import { MiniGame, drawPanel, drawStatus, drawResult } from './miniGame.js';
import { COLORS, font, fillRound } from '../ui/theme.js';

const INGREDIENTS = [
  { label: '떡', code: 'KeyA', key: 'A', color: '#f3e3c3' },
  { label: '소시지', code: 'KeyS', key: 'S', color: '#e58a74' },
  { label: '어묵', code: 'KeyD', key: 'D', color: '#e6b566' },
  { label: '대파', code: 'KeyF', key: 'F', color: '#9fcf8c' },
];
const ORDER_LENGTHS = [3, 3, 4, 4, 5]; // 꼬치마다 꽂을 재료 수 (개수 = 만들어야 하는 꼬치 수)
const SECONDS_PER_ORDER = 7; // 꼬치 하나당 제한 시간
const MAX_MISTAKES = 2; // 이보다 많이 틀리면 실패

export class SkewerGame extends MiniGame {
  constructor() {
    super();
    this.round = 0; // 완성한 꼬치 수
    this.mistakes = 0;
    this.touchKeys = INGREDIENTS;
    this.newOrder();
  }

  // 새 주문: 재료를 무작위로 고르고 처음부터 꽂음
  newOrder() {
    this.order = Array.from({ length: ORDER_LENGTHS[this.round] }, () => INGREDIENTS[Math.floor(Math.random() * INGREDIENTS.length)]);
    this.placed = 0; // 지금 꼬치에 꽂은 재료 수
    this.timeLeft = SECONDS_PER_ORDER;
  }

  update(deltaTime, input) {
    if (this.updateResult(deltaTime)) return;

    this.timeLeft -= deltaTime;
    const pressed = INGREDIENTS.find((item) => input.wasPressed(item.code));

    if (pressed) this.place(pressed);
    else if (this.timeLeft <= 0) this.miss(); // 시간 초과도 실수
  }

  place(ingredient) {
    if (ingredient !== this.order[this.placed]) {
      this.miss();
      return;
    }
    this.placed += 1;
    if (this.placed < this.order.length) return;

    this.round += 1;
    if (this.round >= ORDER_LENGTHS.length) this.end(true);
    else this.newOrder();
  }

  // 실수: 같은 길이의 새 주문으로 다시 꽂음
  miss() {
    this.mistakes += 1;
    if (this.mistakes > MAX_MISTAKES) this.end(false);
    else this.newOrder();
  }

  render(ctx, width, height) {
    drawPanel(ctx, width, height, '떡꼬치 만들기', controlText(
      '주문에 나온 재료를 왼쪽부터 순서대로 꽂으세요 (A S D F)',
      '주문에 나온 재료를 왼쪽부터 순서대로 누르세요'
    ));

    const total = ORDER_LENGTHS.length;
    drawStatus(ctx, width, `꼬치 ${Math.min(this.round + 1, total)} / ${total}   실수 ${this.mistakes} / ${MAX_MISTAKES}`);

    // 꼬치 막대와 재료 (꽂은 재료는 진하게, 남은 재료는 흐리게, 지금 차례는 파란 테두리)
    const size = 80;
    const gap = 10;
    const rowWidth = this.order.length * (size + gap) - gap;
    const startX = (width - rowWidth) / 2;
    const y = 150;
    fillRound(ctx, startX - 24, y + size / 2 - 4, rowWidth + 48, 8, 4, '#b98d5a');

    ctx.textAlign = 'center';
    this.order.forEach((item, index) => {
      const x = startX + index * (size + gap);
      if (index === this.placed && this.result === null) fillRound(ctx, x - 4, y - 4, size + 8, size + 8, 16, COLORS.blue);
      fillRound(ctx, x, y, size, size, 12, index < this.placed ? item.color : COLORS.item);
      ctx.fillStyle = COLORS.ink;
      ctx.font = font(20, 700);
      ctx.fillText(item.label, x + size / 2, y + size / 2 + 7);
      if (index < this.placed) {
        ctx.fillStyle = COLORS.green;
        ctx.font = font(18, 800);
        ctx.fillText('✓', x + size / 2, y + size + 22);
      }
    });

    // 재료별 키 안내 (모바일은 버튼에 재료 이름이 있어서 필요 없음)
    if (!isMobile()) INGREDIENTS.forEach((item, index) => {
      const x = width / 2 + (index - 1.5) * 110;
      fillRound(ctx, x - 24, 290, 48, 48, 10, COLORS.blue);
      ctx.fillStyle = '#ffffff';
      ctx.font = font(24, 700);
      ctx.fillText(item.key, x, 322);
      ctx.fillStyle = COLORS.inkSoft;
      ctx.font = font(15, 600);
      ctx.fillText(item.label, x, 360);
    });

    // 남은 시간 막대
    const barWidth = 360;
    const barX = (width - barWidth) / 2;
    const timeRatio = Math.max(0, this.timeLeft / SECONDS_PER_ORDER);
    fillRound(ctx, barX, 388, barWidth, 12, 6, COLORS.track);
    fillRound(ctx, barX, 388, barWidth * timeRatio, 12, 6, timeRatio < 0.3 ? COLORS.orange : COLORS.blue);

    drawResult(ctx, width, height, this.result);
  }
}
