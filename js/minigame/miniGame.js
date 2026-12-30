// 미니게임의 부모 클래스: 새 미니게임은 이 클래스를 상속하고 update() / render()만 구현하면 됨
//  update(dt, input)  매 프레임 호출. 끝나면 end(성공 여부)를 호출
//  render(ctx, w, h)  화면에 그림 (w, h: 화면 크기)
// end()를 부르면 잠깐 결과를 보여 준 뒤 finished = true 가 되고, 결과는 success에 담김
import { COLORS, font, drawGlass } from '../ui/theme.js';
import { isMobile } from '../core/controlMode.js';
import { audio } from '../audio/audioManager.js';

const RESULT_SECONDS = 0.9;

export class MiniGame {
  constructor() {
    this.finished = false; // true가 되면 MiniGameManager가 결과를 전달하고 끝냄
    this.success = false;
    this.result = null; // 결과가 정해졌는지 (null이면 진행 중)
    this.resultTimer = 0;

    // 모바일 조작 (필요한 미니게임만 바꿈)
    this.touchActionLabel = '누르기'; // 상호작용 버튼의 글자 (Space로 처리됨)
    this.touchKeys = null; // 버튼이 여러 개 필요하면 [{ label, code }]
  }

  // 결과를 정함 (이미 정해졌으면 무시)
  end(success) {
    if (this.result !== null) return;
    this.result = success;
    this.resultTimer = RESULT_SECONDS;
    audio.playSe(success ? 'minigame_success' : 'minigame_fail');
  }

  // 결과를 보여 주는 중이면 true (이때는 입력을 받지 않음)
  updateResult(deltaTime) {
    if (this.result === null) return false;

    this.resultTimer -= deltaTime;
    if (this.resultTimer <= 0) {
      this.success = this.result;
      this.finished = true;
    }
    return true;
  }

  update(deltaTime, input) {}

  // 화면을 직접 탭함 (x, y: render()와 같은 좌표)
  tap(x, y) {}

  render(ctx, width, height) {}
}

// 공통 화면: 살짝 어두운 배경 + 유리 패널 + 제목 + 안내 문구 (미니게임 render()에서 먼저 호출)
export function drawPanel(ctx, width, height, title, hint) {
  ctx.fillStyle = 'rgba(18, 22, 36, 0.42)';
  ctx.fillRect(0, 0, width, height);
  // 캔버스에는 흐림 효과가 없으므로 글씨가 잘 보이게 조금 더 진한 흰색을 사용
  drawGlass(ctx, 28, 18, width - 56, height - 36, { radius: 16, alpha: 0.94 });

  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(24, 700);
  ctx.fillText(title, width / 2, 60);

  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = font(isMobile() ? 18 : 14); // 휴대폰에서는 화면이 작으므로 크게
  ctx.fillText(hint, width / 2, height - 36);
}

// 제목 아래의 진행 상황 한 줄 (단계, 실수, 남은 시간 등)
export function drawStatus(ctx, width, text, y = 94) {
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.inkSoft;
  ctx.font = font(16, 600);
  ctx.fillText(text, width / 2, y);
}

// 결과 문구 (성공 / 실패)
export function drawResult(ctx, width, height, result) {
  if (result === null) return;

  drawGlass(ctx, width / 2 - 110, height / 2 - 42, 220, 84, { radius: 16, alpha: 0.96 });
  ctx.fillStyle = result ? COLORS.green : COLORS.red;
  ctx.font = font(32, 800);
  ctx.textAlign = 'center';
  ctx.fillText(result ? '✓ 성공' : '실패', width / 2, height / 2 + 11);
}