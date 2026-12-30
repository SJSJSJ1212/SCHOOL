// 알리오 올리오 만들기: 움직이는 게이지가 초록 구간에 있을 때 Space (3단계, 실수는 2번까지)
import { MiniGame, drawPanel, drawResult } from './miniGame.js';

const STAGES = ['면 삶기', '마늘 볶기', '소스 섞기'];
const MAX_MISTAKES = 2; // 이보다 많이 틀리면 실패
const ZONE_HALF_WIDTH = 0.1; // 초록 구간 크기 (게이지 전체가 1)
const BASE_SPEED = 0.9; // 게이지가 왕복하는 속도 (단계가 올라갈수록 빨라짐)

export class AglioGame extends MiniGame {
  constructor() {
    super();
    this.stage = 0;
    this.mistakes = 0;
    this.position = 0; // 게이지 위치 (0 ~ 1)
    this.direction = 1;
    this.zoneCenter = this.pickZone();
    this.flash = 0;
  }

  pickZone() {
    return 0.25 + Math.random() * 0.5;
  }

  update(deltaTime, input) {
    if (this.updateResult(deltaTime)) return;

    this.flash = Math.max(0, this.flash - deltaTime);

    // 게이지 왕복
    const speed = BASE_SPEED + this.stage * 0.35;
    this.position += this.direction * speed * deltaTime;
    if (this.position >= 1) {
      this.position = 1;
      this.direction = -1;
    } else if (this.position <= 0) {
      this.position = 0;
      this.direction = 1;
    }

    if (input.wasPressed('Space')) this.press();
  }

  press() {
    const hit = Math.abs(this.position - this.zoneCenter) <= ZONE_HALF_WIDTH;
    this.flash = 0.25;

    if (hit) {
      this.stage += 1;
      this.zoneCenter = this.pickZone();
      if (this.stage >= STAGES.length) this.end(true);
    } else {
      this.mistakes += 1;
      if (this.mistakes > MAX_MISTAKES) this.end(false);
    }
  }

  render(ctx, width, height) {
    drawPanel(ctx, width, height, '알리오 올리오 만들기', '초록 구간에서 Space를 누르세요');

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '18px sans-serif';
    ctx.fillText(`${STAGES[Math.min(this.stage, STAGES.length - 1)]}   실수 ${this.mistakes} / ${MAX_MISTAKES}`, width / 2, 100);

    // 게이지
    const barWidth = 440;
    const barX = (width - barWidth) / 2;
    const barY = height / 2 - 20;
    ctx.fillStyle = '#374151';
    ctx.fillRect(barX, barY, barWidth, 40);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(barX + (this.zoneCenter - ZONE_HALF_WIDTH) * barWidth, barY, ZONE_HALF_WIDTH * 2 * barWidth, 40);
    ctx.fillStyle = this.flash > 0 ? '#fde68a' : '#ffffff';
    ctx.fillRect(barX + this.position * barWidth - 4, barY - 10, 8, 60);

    drawResult(ctx, width, height, this.result);
  }
}