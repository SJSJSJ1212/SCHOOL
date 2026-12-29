// 게임 전체를 관리: Canvas 초기화, 게임 루프, 업데이트, 그리기
const SCREEN_WIDTH = 640;
const SCREEN_HEIGHT = 480;

// 한 프레임의 최대 시간(초). 탭을 바꿨다 돌아왔을 때 값이 튀지 않게 함
const MAX_DELTA_TIME = 0.05;

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.canvas.width = SCREEN_WIDTH;
    this.canvas.height = SCREEN_HEIGHT;
    this.ctx = canvas.getContext('2d');

    this.lastTime = null;
    this.deltaTime = 0;
    this.elapsedTime = 0; // 루프 동작 확인용
  }

  start() {
    requestAnimationFrame((time) => this.loop(time));
  }

  loop(time) {
    // Delta Time: 이전 프레임부터 지난 시간(초)
    if (this.lastTime === null) this.lastTime = time;
    this.deltaTime = Math.min((time - this.lastTime) / 1000, MAX_DELTA_TIME);
    this.lastTime = time;

    this.update(this.deltaTime);
    this.render();

    requestAnimationFrame((nextTime) => this.loop(nextTime));
  }

  // 게임 상태를 갱신 (앞으로 플레이어 등이 여기에 추가됨)
  update(deltaTime) {
    this.elapsedTime += deltaTime;
  }

  // 화면을 그림
  render() {
    const { ctx } = this;

    ctx.fillStyle = '#2d3047';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    const fps = this.deltaTime > 0 ? Math.round(1 / this.deltaTime) : 0;

    ctx.fillStyle = '#ffffff';
    ctx.font = '16px sans-serif';
    ctx.fillText(`실행 시간: ${this.elapsedTime.toFixed(1)}초`, 16, 28);
    ctx.fillText(`FPS: ${fps}`, 16, 52);
  }
}