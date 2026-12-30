// 미니게임의 부모 클래스: 새 미니게임은 이 클래스를 상속하고 update() / render()만 구현하면 됨
//  update(dt, input)  매 프레임 호출. 끝나면 end(성공 여부)를 호출
//  render(ctx, w, h)  화면에 그림 (w, h: 화면 크기)
// end()를 부르면 잠깐 결과를 보여 준 뒤 finished = true 가 되고, 결과는 success에 담김
const RESULT_SECONDS = 0.9;

export class MiniGame {
  constructor() {
    this.finished = false; // true가 되면 MiniGameManager가 결과를 전달하고 끝냄
    this.success = false;
    this.result = null; // 결과가 정해졌는지 (null이면 진행 중)
    this.resultTimer = 0;
  }

  // 결과를 정함 (이미 정해졌으면 무시)
  end(success) {
    if (this.result !== null) return;
    this.result = success;
    this.resultTimer = RESULT_SECONDS;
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

  render(ctx, width, height) {}
}

// 공통 화면: 어두운 배경 + 제목 + 안내 문구 (미니게임 render()에서 먼저 호출)
export function drawPanel(ctx, width, height, title, hint) {
  ctx.fillStyle = 'rgba(8, 10, 24, 0.9)';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, width / 2, 60);

  ctx.fillStyle = '#ffffff';
  ctx.font = '16px sans-serif';
  ctx.fillText(hint, width / 2, height - 36);
}

// 결과 문구 (성공 / 실패)
export function drawResult(ctx, width, height, result) {
  if (result === null) return;

  ctx.fillStyle = result ? '#86efac' : '#fca5a5';
  ctx.font = 'bold 40px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(result ? '성공!' : '실패...', width / 2, height / 2 + 150);
}