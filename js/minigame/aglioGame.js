// 알리오 올리오 만들기: 움직이는 게이지가 초록 구간에 있을 때 Space
// options로 단계/난이도/제한 시간을 바꿀 수 있음 (요리대회 미니게임이 이 클래스를 상속해서 설정만 바꿈)
import { controlText } from '../core/controlMode.js';
import { MiniGame, drawPanel, drawStatus, drawResult } from './miniGame.js';
import { COLORS, fillRound } from '../ui/theme.js';

const DEFAULTS = {
  title: '알리오 올리오 만들기',
  hint: '초록 구간에서 Space를 누르세요',
  touchHint: '초록 구간에서 버튼을 누르세요', // 모바일 안내
  stages: ['면 삶기', '마늘 볶기', '소스 섞기'], // 단계 이름 (개수 = 성공해야 하는 횟수)
  maxMistakes: 2, // 이보다 많이 틀리면 실패
  zoneHalfWidth: 0.1, // 초록 구간 크기 (게이지 전체가 1)
  baseSpeed: 0.9, // 게이지가 왕복하는 속도
  speedUp: 0.35, // 단계가 올라갈 때마다 빨라지는 정도
  timeLimit: null, // 제한 시간(초), null이면 없음
};

export class AglioGame extends MiniGame {
  constructor(options = {}) {
    super();
    this.config = { ...DEFAULTS, ...options };
    this.stage = 0;
    this.mistakes = 0;
    this.position = 0; // 게이지 위치 (0 ~ 1)
    this.direction = 1;
    this.zoneCenter = this.pickZone();
    this.flash = 0;
    this.timeLeft = this.config.timeLimit;
  }

  pickZone() {
    const margin = this.config.zoneHalfWidth + 0.05;
    return margin + Math.random() * (1 - margin * 2);
  }

  update(deltaTime, input) {
    if (this.updateResult(deltaTime)) return;

    // 제한 시간: 지나면 실패
    if (this.timeLeft !== null) {
      this.timeLeft -= deltaTime;
      if (this.timeLeft <= 0) {
        this.end(false);
        return;
      }
    }

    this.flash = Math.max(0, this.flash - deltaTime);

    // 게이지 왕복
    const speed = this.config.baseSpeed + this.stage * this.config.speedUp;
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
    const hit = Math.abs(this.position - this.zoneCenter) <= this.config.zoneHalfWidth;
    this.flash = 0.25;

    if (hit) {
      this.stage += 1;
      this.zoneCenter = this.pickZone();
      if (this.stage >= this.config.stages.length) this.end(true);
    } else {
      this.mistakes += 1;
      if (this.mistakes > this.config.maxMistakes) this.end(false);
    }
  }

  render(ctx, width, height) {
    const { title, hint, touchHint, stages, maxMistakes, zoneHalfWidth } = this.config;
    drawPanel(ctx, width, height, title, controlText(hint, touchHint));

    const stageName = stages[Math.min(this.stage, stages.length - 1)];
    drawStatus(ctx, width, `${stageName} (${Math.min(this.stage + 1, stages.length)}/${stages.length})   실수 ${this.mistakes} / ${maxMistakes}`);
    if (this.timeLeft !== null) drawStatus(ctx, width, `남은 시간 ${Math.max(0, Math.ceil(this.timeLeft))}초`, 120);

    // 게이지
    const barWidth = 440;
    const barX = (width - barWidth) / 2;
    const barY = height / 2 - 20;
    fillRound(ctx, barX, barY, barWidth, 40, 10, COLORS.track);
    ctx.fillStyle = COLORS.greenSoft;
    ctx.fillRect(barX + (this.zoneCenter - zoneHalfWidth) * barWidth, barY, zoneHalfWidth * 2 * barWidth, 40);
    fillRound(ctx, barX + this.position * barWidth - 4, barY - 10, 8, 60, 4, this.flash > 0 ? COLORS.orange : COLORS.blue);

    drawResult(ctx, width, height, this.result);
  }
}