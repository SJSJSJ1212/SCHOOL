// 붕어 잡기: Space를 누르고 있으면 초록 칸이 올라가고, 떼면 내려감. 물고기를 초록 칸 안에 두어 게이지를 채우기
import { controlText } from '../core/controlMode.js';
import { MiniGame, drawPanel, drawStatus, drawResult } from './miniGame.js';
import { COLORS, fillRound } from '../ui/theme.js';

const TIME_LIMIT = 30; // 제한 시간(초)
const TRACK_HEIGHT = 300; // 낚시 칸의 높이(픽셀)
const ZONE_HEIGHT = 90; // 초록 칸의 높이
const ZONE_RISE = 520; // Space를 누를 때 올라가는 힘
const ZONE_FALL = 380; // Space를 뗄 때 내려가는 힘
const FILL_SPEED = 0.25; // 물고기가 칸 안에 있을 때 게이지가 차는 속도 (초당)
const DRAIN_SPEED = 0.18; // 칸 밖일 때 게이지가 줄어드는 속도

export class FishingGame extends MiniGame {
  constructor() {
    super();
    this.timeLeft = TIME_LIMIT;
    this.progress = 0.3; // 잡기 게이지 (0 ~ 1, 1이 되면 성공)
    this.zoneTop = TRACK_HEIGHT - ZONE_HEIGHT; // 초록 칸의 위쪽 위치
    this.zoneSpeed = 0;
    this.fishY = TRACK_HEIGHT / 2; // 물고기 위치
    this.fishTarget = this.fishY;
    this.fishTimer = 0;
    this.touchActionLabel = '올리기';
  }

  update(deltaTime, input) {
    if (this.updateResult(deltaTime)) return;

    this.timeLeft -= deltaTime;

    // 초록 칸: Space를 누르면 위로, 떼면 아래로
    this.zoneSpeed += (input.isDown('Space') ? -ZONE_RISE : ZONE_FALL) * deltaTime;
    this.zoneSpeed = Math.max(-260, Math.min(260, this.zoneSpeed));
    this.zoneTop += this.zoneSpeed * deltaTime;
    if (this.zoneTop < 0 || this.zoneTop > TRACK_HEIGHT - ZONE_HEIGHT) {
      this.zoneTop = Math.max(0, Math.min(this.zoneTop, TRACK_HEIGHT - ZONE_HEIGHT));
      this.zoneSpeed = 0;
    }

    // 물고기: 일정 시간마다 새 목표 위치로 이동
    this.fishTimer -= deltaTime;
    if (this.fishTimer <= 0) {
      this.fishTarget = 20 + Math.random() * (TRACK_HEIGHT - 40);
      this.fishTimer = 0.7 + Math.random() * 0.8;
    }
    this.fishY += (this.fishTarget - this.fishY) * Math.min(1, deltaTime * 3);

    // 물고기가 초록 칸 안에 있으면 게이지가 참
    const inside = this.fishY >= this.zoneTop && this.fishY <= this.zoneTop + ZONE_HEIGHT;
    this.progress += (inside ? FILL_SPEED : -DRAIN_SPEED) * deltaTime;
    this.progress = Math.max(0, Math.min(1, this.progress));

    if (this.progress >= 1) this.end(true);
    else if (this.timeLeft <= 0) this.end(false);
  }

  render(ctx, width, height) {
    drawPanel(ctx, width, height, '붕어 잡기', controlText(
      'Space를 누르고 있으면 초록 칸이 올라갑니다. 물고기를 칸 안에 두세요',
      '버튼을 누르고 있으면 초록 칸이 올라갑니다'
    ));

    drawStatus(ctx, width, `남은 시간 ${Math.max(0, Math.ceil(this.timeLeft))}초`);

    const trackX = width / 2 - 40;
    const trackY = 110;
    fillRound(ctx, trackX, trackY, 80, TRACK_HEIGHT, 10, COLORS.blueSoft);
    fillRound(ctx, trackX, trackY + this.zoneTop, 80, ZONE_HEIGHT, 10, COLORS.greenSoft);

    // 물고기
    fillRound(ctx, trackX + 25, trackY + this.fishY - 8, 30, 16, 8, COLORS.orange);

    // 잡기 게이지 (오른쪽)
    const gaugeX = trackX + 130;
    fillRound(ctx, gaugeX, trackY, 16, TRACK_HEIGHT, 8, COLORS.track);
    fillRound(ctx, gaugeX, trackY + TRACK_HEIGHT * (1 - this.progress), 16, TRACK_HEIGHT * this.progress, 8, COLORS.blue);

    drawResult(ctx, width, height, this.result);
  }
}