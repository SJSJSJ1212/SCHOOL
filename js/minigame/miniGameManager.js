// 미니게임 관리: 하나를 시작하고, 진행하고, 끝나면 결과를 전달 (미니게임의 내용은 알 필요 없음)
// 실행 중에는 Game이 월드 업데이트 대신 이 매니저를 갱신하고, 화면 위에 미니게임을 그림
export class MiniGameManager {
  // games: 미니게임 id -> 클래스 (minigame/index.js)
  constructor(games) {
    this.games = games;
    this.active = null;
    this.onFinish = null;
  }

  get isActive() {
    return this.active !== null;
  }

  // 미니게임 시작. 끝나면 onFinish(성공 여부, 미니게임 객체)를 호출. 없는 id면 false
  start(id, onFinish) {
    const MiniGameClass = this.games[id];
    if (!MiniGameClass) {
      console.warn(`미니게임을 찾을 수 없습니다: ${id}`);
      return false;
    }

    this.active = new MiniGameClass();
    this.onFinish = onFinish;
    return true;
  }

  update(deltaTime, input) {
    if (!this.active) return;

    this.active.update(deltaTime, input);
    if (this.active.finished) {
      const game = this.active;
      const callback = this.onFinish;
      this.cancel();
      callback?.(game.success, game);
    }
  }

  // 화면을 직접 탭함 (모바일)
  tap(x, y) {
    this.active?.tap(x, y);
  }

  // 결과를 전달하지 않고 중단 (컷신을 건너뛸 때 등)
  cancel() {
    this.active = null;
    this.onFinish = null;
  }

  render(ctx, width, height) {
    this.active?.render(ctx, width, height);
  }
}